/**
 * Copyright (c) 2025 甘智斌
 * 
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 * 
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 * 
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

// API基础URL
const API_BASE = 'http://localhost:3000/api';

// DOM元素
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const selectBtn = document.getElementById('selectBtn');
const refreshBtn = document.getElementById('refreshBtn');
const gallery = document.getElementById('gallery');
const uploadProgress = document.getElementById('uploadProgress');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalFilename = document.getElementById('modalFilename');
const modalSize = document.getElementById('modalSize');
const closeModal = document.getElementById('closeModal');
const deleteBtn = document.getElementById('deleteBtn');
const copyUrlBtn = document.getElementById('copyUrlBtn');
const statusIndicator = document.getElementById('statusIndicator');
const statusText = document.getElementById('statusText');
const toast = document.getElementById('toast');

// 当前选中的图片
let currentImage = null;

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    checkHealth();
    loadImages();
    setupEventListeners();
});

// 设置事件监听器
function setupEventListeners() {
    // 选择文件按钮
    selectBtn.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('click', () => fileInput.click());
    
    // 文件选择
    fileInput.addEventListener('change', handleFileSelect);
    
    // 拖拽上传
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    
    // 刷新按钮
    refreshBtn.addEventListener('click', loadImages);
    
    // 模态框
    closeModal.addEventListener('click', closeImageModal);
    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            closeImageModal();
        }
    });
    
    // 删除按钮
    deleteBtn.addEventListener('click', deleteCurrentImage);
    
    // 复制链接按钮
    copyUrlBtn.addEventListener('click', copyImageUrl);
    
    // ESC键关闭模态框
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && imageModal.classList.contains('show')) {
            closeImageModal();
        }
    });
}

// 检查服务器健康状态
async function checkHealth() {
    try {
        const response = await fetch(`${API_BASE}/health`);
        const data = await response.json();
        
        const statusDot = statusIndicator.querySelector('.status-dot');
        if (data.status === 'ok') {
            statusDot.classList.add('online');
            statusDot.classList.remove('offline');
            statusText.textContent = data.ossConfigured ? 'OSS已配置' : '本地存储模式';
        } else {
            throw new Error('服务器异常');
        }
    } catch (error) {
        const statusDot = statusIndicator.querySelector('.status-dot');
        statusDot.classList.add('offline');
        statusDot.classList.remove('online');
        statusText.textContent = '连接失败';
        showToast('无法连接到服务器', 'error');
    }
}

// 加载图片列表
async function loadImages() {
    gallery.innerHTML = '<div class="loading">加载中...</div>';
    
    try {
        const response = await fetch(`${API_BASE}/images`);
        const data = await response.json();
        
        if (data.success && data.images.length > 0) {
            renderGallery(data.images);
        } else {
            gallery.innerHTML = '<div class="empty">暂无图片，上传一些图片吧！</div>';
        }
    } catch (error) {
        console.error('加载图片失败:', error);
        gallery.innerHTML = '<div class="empty">加载失败，请刷新重试</div>';
        showToast('加载图片失败', 'error');
    }
}

// 渲染图片库
function renderGallery(images) {
    gallery.innerHTML = '';
    
    images.forEach(image => {
        const card = document.createElement('div');
        card.className = 'image-card';
        
        // 转义HTML，防止XSS
        const safeName = escapeHtml(image.name || '未命名');
        // 确保URL是完整的，如果是相对路径则添加协议和域名
        let safeUrl = image.url;
        if (!safeUrl.startsWith('http') && !safeUrl.startsWith('/')) {
            safeUrl = '/' + safeUrl;
        }
        
        // 创建img元素以便更好地控制加载
        const img = document.createElement('img');
        img.src = safeUrl;
        img.alt = safeName;
        img.loading = 'lazy';
        img.onerror = function() {
            // 图片加载失败时显示占位图
            this.onerror = null;
            this.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Crect fill=\'%23ddd\' width=\'200\' height=\'200\'/%3E%3Ctext fill=\'%23999\' font-family=\'sans-serif\' font-size=\'14\' x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\'%3E图片加载失败%3C/text%3E%3C/svg%3E';
            console.error('图片加载失败:', safeUrl);
        };
        img.onload = function() {
            console.log('图片加载成功:', safeUrl);
        };
        
        const imageInfo = document.createElement('div');
        imageInfo.className = 'image-info';
        imageInfo.innerHTML = `
            <div class="image-name" title="${safeName}">${safeName}</div>
            <div class="image-size">${formatFileSize(image.size)}</div>
        `;
        
        card.appendChild(img);
        card.appendChild(imageInfo);
        card.addEventListener('click', () => openImageModal(image));
        gallery.appendChild(card);
    });
}

// HTML转义函数
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 处理文件选择
function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
        uploadFiles(files);
    }
}

// 处理拖拽悬停
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

// 处理拖拽放下
function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
        file.type.startsWith('image/')
    );
    
    if (files.length > 0) {
        uploadFiles(files);
    } else {
        showToast('请拖拽图片文件', 'error');
    }
}

// 上传文件
async function uploadFiles(files) {
    for (const file of files) {
        await uploadSingleFile(file);
    }
    fileInput.value = ''; // 清空input
}

// 上传单个文件
async function uploadSingleFile(file) {
    // 验证文件大小
    if (file.size > 10 * 1024 * 1024) {
        showToast(`文件 ${file.name} 超过10MB限制`, 'error');
        return;
    }
    
    const formData = new FormData();
    formData.append('image', file);
    
    // 显示上传进度
    uploadProgress.style.display = 'block';
    progressFill.style.width = '0%';
    progressText.textContent = `上传中: ${file.name}...`;
    
    try {
        const xhr = new XMLHttpRequest();
        
        // 上传进度
        xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable) {
                const percent = (e.loaded / e.total) * 100;
                progressFill.style.width = percent + '%';
            }
        });
        
        // 上传完成
        xhr.addEventListener('load', () => {
            if (xhr.status === 200) {
                const response = JSON.parse(xhr.responseText);
                showToast(`上传成功: ${file.name}`, 'success');
                loadImages(); // 刷新列表
            } else {
                const error = JSON.parse(xhr.responseText);
                showToast(`上传失败: ${error.message || error.error}`, 'error');
            }
            uploadProgress.style.display = 'none';
        });
        
        // 上传错误
        xhr.addEventListener('error', () => {
            showToast(`上传失败: ${file.name}`, 'error');
            uploadProgress.style.display = 'none';
        });
        
        xhr.open('POST', `${API_BASE}/upload`);
        xhr.send(formData);
        
    } catch (error) {
        console.error('上传错误:', error);
        showToast(`上传失败: ${error.message}`, 'error');
        uploadProgress.style.display = 'none';
    }
}

// 打开图片预览模态框
function openImageModal(image) {
    currentImage = image;
    modalImage.src = image.url;
    // 只显示文件名，不显示完整路径
    const displayName = image.name || (image.fullPath ? image.fullPath.split('/').pop() : '未命名');
    modalFilename.textContent = displayName;
    modalSize.textContent = `大小: ${formatFileSize(image.size)}`;
    imageModal.classList.add('show');
}

// 关闭图片预览模态框
function closeImageModal() {
    imageModal.classList.remove('show');
    currentImage = null;
}

// 删除当前图片
async function deleteCurrentImage() {
    if (!currentImage) return;
    
    // 获取文件名（可能是完整路径或只是文件名）
    const filename = currentImage.name || (currentImage.fullPath ? currentImage.fullPath.split('/').pop() : '');
    
    if (!confirm(`确定要删除图片 "${filename}" 吗？`)) {
        return;
    }
    
    try {
        // 对文件名进行编码
        const encodedFilename = encodeURIComponent(filename);
        const response = await fetch(`${API_BASE}/images/${encodedFilename}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('删除成功', 'success');
            closeImageModal();
            loadImages(); // 刷新列表
        } else {
            showToast(`删除失败: ${data.error}`, 'error');
        }
    } catch (error) {
        console.error('删除错误:', error);
        showToast('删除失败', 'error');
    }
}

// 复制图片链接
function copyImageUrl() {
    if (!currentImage) return;
    
    const fullUrl = currentImage.url.startsWith('http') 
        ? currentImage.url 
        : `${window.location.origin}${currentImage.url}`;
    
    navigator.clipboard.writeText(fullUrl).then(() => {
        showToast('链接已复制到剪贴板', 'success');
    }).catch(() => {
        // 降级方案
        const textarea = document.createElement('textarea');
        textarea.value = fullUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('链接已复制到剪贴板', 'success');
    });
}

// 格式化文件大小
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// 显示Toast提示
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

