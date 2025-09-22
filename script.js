class ModelComparator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.loadSavedConfigs();
        
        // 对话历史管理
        this.conversationHistoryA = [];
        this.conversationHistoryB = [];
        this.hasActiveConversation = false;
        
        // 自定义API和模型数据
        this.customApis = this.loadCustomApis();
        this.customModels = this.loadCustomModels();
        
        // 初始化下拉选择
        this.updateDropdownOptions();
    }

    initializeElements() {
        // API配置元素
        this.apiUrlA = document.getElementById('api-url-a');
        this.modelNameA = document.getElementById('model-name-a');
        this.apiKeyA = document.getElementById('api-key-a');
        
        this.apiUrlB = document.getElementById('api-url-b');
        this.modelNameB = document.getElementById('model-name-b');
        this.apiKeyB = document.getElementById('api-key-b');

        // 提示词元素
        this.systemPrompt = document.getElementById('system-prompt');
        this.userPrompt = document.getElementById('user-prompt');
        this.sendBtn = document.getElementById('send-btn');
        this.clearSystemBtn = document.getElementById('clear-system');
        this.clearUserBtn = document.getElementById('clear-user');
        this.presetSelect = document.getElementById('preset-prompts');
        
        // 系统提示词切换相关元素
        this.systemSharedToggle = document.getElementById('system-shared-toggle');
        this.systemToggleLabel = document.getElementById('system-toggle-label');
        this.systemSharedContainer = document.getElementById('system-shared-container');
        this.systemSeparateContainer = document.getElementById('system-separate-container');
        this.systemPromptA = document.getElementById('system-prompt-a');
        this.systemPromptB = document.getElementById('system-prompt-b');
        
        // 下拉选择元素
        this.apiUrlSelectA = document.getElementById('api-url-select-a');
        this.apiUrlSelectB = document.getElementById('api-url-select-b');
        this.modelSelectA = document.getElementById('model-select-a');
        this.modelSelectB = document.getElementById('model-select-b');
        
        // 管理弹窗元素
        this.manageApisBtn = document.getElementById('manage-apis');
        this.manageModelsBtn = document.getElementById('manage-models');
        this.apiModal = document.getElementById('api-management-modal');
        this.modelModal = document.getElementById('model-management-modal');
        this.closeApiModal = document.getElementById('close-api-modal');
        this.closeModelModal = document.getElementById('close-model-modal');
        
        // 用户输入切换相关元素
        this.userSharedToggle = document.getElementById('user-shared-toggle');
        this.userToggleLabel = document.getElementById('user-toggle-label');
        this.userSharedContainer = document.getElementById('user-shared-container');
        this.userSeparateContainer = document.getElementById('user-separate-container');
        this.userPromptA = document.getElementById('user-prompt-a');
        this.userPromptB = document.getElementById('user-prompt-b');
        this.sendBtnA = document.getElementById('send-btn-a');
        this.sendBtnB = document.getElementById('send-btn-b');
        this.sendBothBtn = document.getElementById('send-both-btn');
        this.newConversationBtnSeparate = document.getElementById('new-conversation-btn-separate');
        
        // 连接测试按钮和状态
        this.testBtnA = document.getElementById('test-connection-a');
        this.testBtnB = document.getElementById('test-connection-b');
        this.connectionStatusA = document.getElementById('connection-status-a');
        this.connectionStatusB = document.getElementById('connection-status-b');
        
        // 配置折叠按钮
        this.toggleConfigBtn = document.getElementById('toggle-config');
        this.configContent = document.getElementById('config-content');
        
        // 追问功能相关元素
        this.newConversationBtn = document.getElementById('new-conversation-btn');
        this.conversationHistoryElA = document.getElementById('conversation-history-a');
        this.conversationHistoryElB = document.getElementById('conversation-history-b');

        // 结果显示元素
        this.modelATitleEl = document.getElementById('model-a-title');
        this.modelBTitleEl = document.getElementById('model-b-title');
        this.statusA = document.getElementById('status-a');
        this.statusB = document.getElementById('status-b');
        this.timeA = document.getElementById('time-a');
        this.timeB = document.getElementById('time-b');
        this.tokensA = document.getElementById('tokens-a');
        this.tokensB = document.getElementById('tokens-b');
    }

    bindEvents() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        // 保存配置到localStorage
        [this.apiUrlA, this.modelNameA, this.apiKeyA, this.apiUrlB, this.modelNameB, this.apiKeyB, this.systemPrompt, this.systemPromptA, this.systemPromptB].forEach(input => {
            if (input) {
                input.addEventListener('change', () => this.saveConfigs());
                input.addEventListener('input', () => this.saveConfigs()); // 实时保存
            }
        });

        // API地址输入框变化时，清除对应的下拉选择
        this.apiUrlA.addEventListener('input', () => {
            if (this.apiUrlA.value !== this.apiUrlSelectA.value) {
                this.apiUrlSelectA.value = '';
                this.apiUrlA.classList.remove('custom-active');
            }
        });
        this.apiUrlB.addEventListener('input', () => {
            if (this.apiUrlB.value !== this.apiUrlSelectB.value) {
                this.apiUrlSelectB.value = '';
                this.apiUrlB.classList.remove('custom-active');
            }
        });

        // 模型名称输入框变化时，清除对应的下拉选择
        this.modelNameA.addEventListener('input', () => {
            if (this.modelNameA.value !== this.modelSelectA.value) {
                this.modelSelectA.value = '';
                this.modelNameA.classList.remove('custom-active');
            }
        });
        this.modelNameB.addEventListener('input', () => {
            if (this.modelNameB.value !== this.modelSelectB.value) {
                this.modelSelectB.value = '';
                this.modelNameB.classList.remove('custom-active');
            }
        });

        // 更新模型标题
        this.modelNameA.addEventListener('input', () => {
            this.modelATitleEl.textContent = this.modelNameA.value || '模型 A';
        });
        this.modelNameB.addEventListener('input', () => {
            this.modelBTitleEl.textContent = this.modelNameB.value || '模型 B';
        });

        // 系统提示词切换事件
        this.systemSharedToggle.addEventListener('change', () => this.toggleSystemPromptMode());
        
        // 用户输入切换事件
        this.userSharedToggle.addEventListener('change', () => this.toggleUserInputMode());

        // 清空按钮事件
        this.clearSystemBtn.addEventListener('click', () => this.clearSystemPrompts());
        this.clearUserBtn.addEventListener('click', () => this.clearUserPrompts());

        // 分离模式下的发送按钮事件
        this.sendBtnA.addEventListener('click', () => this.sendMessageSeparate('A'));
        this.sendBtnB.addEventListener('click', () => this.sendMessageSeparate('B'));
        this.sendBothBtn.addEventListener('click', () => this.sendMessageSeparate('both'));
        this.newConversationBtnSeparate.addEventListener('click', () => this.startNewConversation());

        // 下拉选择事件
        this.apiUrlSelectA.addEventListener('change', () => this.handleApiUrlSelect('A'));
        this.apiUrlSelectB.addEventListener('change', () => this.handleApiUrlSelect('B'));
        this.modelSelectA.addEventListener('change', () => this.handleModelSelect('A'));
        this.modelSelectB.addEventListener('change', () => this.handleModelSelect('B'));

        // 管理弹窗事件
        this.manageApisBtn.addEventListener('click', () => this.showApiManagement());
        this.manageModelsBtn.addEventListener('click', () => this.showModelManagement());
        this.closeApiModal.addEventListener('click', () => this.hideApiManagement());
        this.closeModelModal.addEventListener('click', () => this.hideModelManagement());
        
        // 点击弹窗背景关闭
        this.apiModal.addEventListener('click', (e) => {
            if (e.target === this.apiModal) this.hideApiManagement();
        });
        this.modelModal.addEventListener('click', (e) => {
            if (e.target === this.modelModal) this.hideModelManagement();
        });

        // 预设提示词选择
        this.presetSelect.addEventListener('change', () => {
            const presets = {
                'translate': '请将以下文本翻译成中文，保持原意和语调：\n\n',
                'code': '请帮我分析以下代码，并提供优化建议：\n\n',
                'creative': '请基于以下主题创作一篇富有创意的短文：\n\n',
                'analysis': '请对以下数据或问题进行深入分析：\n\n'
            };
            
            if (this.presetSelect.value && presets[this.presetSelect.value]) {
                if (this.userSharedToggle.checked) {
                    // 共用模式
                    this.userPrompt.value = presets[this.presetSelect.value];
                    this.userPrompt.focus();
                } else {
                    // 分离模式：同时填入两个输入框
                    this.userPromptA.value = presets[this.presetSelect.value];
                    this.userPromptB.value = presets[this.presetSelect.value];
                    this.userPromptA.focus();
                }
                // 重置选择器
                this.presetSelect.value = '';
            }
        });

        // 连接测试按钮事件
        this.testBtnA.addEventListener('click', () => this.testConnection('A'));
        this.testBtnB.addEventListener('click', () => this.testConnection('B'));

        // API地址自动补全
        this.apiUrlA.addEventListener('blur', () => this.autoCompleteApiUrl(this.apiUrlA));
        this.apiUrlB.addEventListener('blur', () => this.autoCompleteApiUrl(this.apiUrlB));

        // 新对话按钮事件
        this.newConversationBtn.addEventListener('click', () => this.startNewConversation());
        
        // 配置折叠事件
        this.toggleConfigBtn.addEventListener('click', () => this.toggleConfig());
    }

    // 系统提示词模式切换
    toggleSystemPromptMode() {
        const isShared = this.systemSharedToggle.checked;
        
        if (isShared) {
            // 切换到共用模式
            this.systemSharedContainer.style.display = 'block';
            this.systemSeparateContainer.style.display = 'none';
            this.systemToggleLabel.textContent = '共用模式';
        } else {
            // 切换到分离模式
            this.systemSharedContainer.style.display = 'none';
            this.systemSeparateContainer.style.display = 'block';
            this.systemToggleLabel.textContent = '分离模式';
            
            // 如果共用模式有内容，复制到分离模式
            if (this.systemPrompt.value.trim()) {
                if (!this.systemPromptA.value.trim()) {
                    this.systemPromptA.value = this.systemPrompt.value;
                }
                if (!this.systemPromptB.value.trim()) {
                    this.systemPromptB.value = this.systemPrompt.value;
                }
            }
        }
        this.saveConfigs();
    }

    // 用户输入模式切换
    toggleUserInputMode() {
        const isShared = this.userSharedToggle.checked;
        
        if (isShared) {
            // 切换到共用模式
            this.userSharedContainer.style.display = 'block';
            this.userSeparateContainer.style.display = 'none';
            this.userToggleLabel.textContent = '共用模式';
        } else {
            // 切换到分离模式
            this.userSharedContainer.style.display = 'none';
            this.userSeparateContainer.style.display = 'block';
            this.userToggleLabel.textContent = '分离模式';
            
            // 如果共用模式有内容，复制到分离模式
            if (this.userPrompt.value.trim()) {
                if (!this.userPromptA.value.trim()) {
                    this.userPromptA.value = this.userPrompt.value;
                }
                if (!this.userPromptB.value.trim()) {
                    this.userPromptB.value = this.userPrompt.value;
                }
            }
        }
    }

    // 清空系统提示词
    clearSystemPrompts() {
        if (this.systemSharedToggle.checked) {
            this.systemPrompt.value = '';
        } else {
            this.systemPromptA.value = '';
            this.systemPromptB.value = '';
        }
        this.saveConfigs();
    }

    // 清空用户输入
    clearUserPrompts() {
        if (this.userSharedToggle.checked) {
            this.userPrompt.value = '';
        } else {
            this.userPromptA.value = '';
            this.userPromptB.value = '';
        }
    }

    // 分离模式下的消息发送
    async sendMessageSeparate(target) {
        // 验证输入
        if (!this.validateInputsSeparate(target)) {
            return;
        }

        const sendToA = target === 'A' || target === 'both';
        const sendToB = target === 'B' || target === 'both';

        // 禁用相关按钮
        if (sendToA) {
            this.sendBtnA.disabled = true;
            this.sendBtnA.textContent = '发送中...';
        }
        if (sendToB) {
            this.sendBtnB.disabled = true;
            this.sendBtnB.textContent = '发送中...';
        }
        if (target === 'both') {
            this.sendBothBtn.disabled = true;
            this.sendBothBtn.textContent = '发送中...';
        }

        try {
            const promises = [];
            
            if (sendToA) {
                // 添加用户消息到历史A
                const userMessageA = this.userPromptA.value.trim();
                this.addToConversationHistory('A', 'user', userMessageA);
                promises.push(this.callModel('A'));
                // 清空输入框A
                this.userPromptA.value = '';
            }
            
            if (sendToB) {
                // 添加用户消息到历史B
                const userMessageB = this.userPromptB.value.trim();
                this.addToConversationHistory('B', 'user', userMessageB);
                promises.push(this.callModel('B'));
                // 清空输入框B
                this.userPromptB.value = '';
            }

            await Promise.all(promises);
            this.hasActiveConversation = true;
            
        } catch (error) {
            console.error('发送消息过程中出现错误:', error);
        } finally {
            // 恢复按钮
            if (sendToA) {
                this.sendBtnA.disabled = false;
                this.sendBtnA.textContent = '发送 A';
            }
            if (sendToB) {
                this.sendBtnB.disabled = false;
                this.sendBtnB.textContent = '发送 B';
            }
            if (target === 'both') {
                this.sendBothBtn.disabled = false;
                this.sendBothBtn.textContent = '同时发送';
            }
        }
    }

    // 分离模式输入验证
    validateInputsSeparate(target) {
        const requiredFields = [
            { element: this.apiUrlA, name: '模型A的API接口' },
            { element: this.modelNameA, name: '模型A的名称' },
            { element: this.apiKeyA, name: '模型A的API Key' },
            { element: this.apiUrlB, name: '模型B的API接口' },
            { element: this.modelNameB, name: '模型B的名称' },
            { element: this.apiKeyB, name: '模型B的API Key' }
        ];

        // 验证基本配置
        for (const field of requiredFields) {
            if (!field.element.value.trim()) {
                alert(`请填写${field.name}`);
                field.element.focus();
                return false;
            }
        }

        // 验证用户输入
        if (target === 'A' || target === 'both') {
            if (!this.userPromptA.value.trim()) {
                alert('请填写模型A的输入内容');
                this.userPromptA.focus();
                return false;
            }
        }
        
        if (target === 'B' || target === 'both') {
            if (!this.userPromptB.value.trim()) {
                alert('请填写模型B的输入内容');
                this.userPromptB.focus();
                return false;
            }
        }

        return true;
    }

    // 处理API地址下拉选择
    handleApiUrlSelect(model) {
        const isModelA = model === 'A';
        const selectElement = isModelA ? this.apiUrlSelectA : this.apiUrlSelectB;
        const inputElement = isModelA ? this.apiUrlA : this.apiUrlB;
        
        const selectedValue = selectElement.value;
        
        if (selectedValue === 'custom') {
            // 选择自定义，高亮输入框
            inputElement.classList.add('custom-active');
            inputElement.focus();
            inputElement.placeholder = '请输入自定义API接口地址';
        } else if (selectedValue) {
            // 选择预设API
            inputElement.classList.remove('custom-active');
            inputElement.value = selectedValue;
            inputElement.placeholder = '或直接输入API接口';
            this.saveConfigs();
        } else {
            // 清空选择
            inputElement.classList.remove('custom-active');
            inputElement.placeholder = '或直接输入API接口';
        }
    }

    // 处理模型下拉选择
    handleModelSelect(model) {
        const isModelA = model === 'A';
        const selectElement = isModelA ? this.modelSelectA : this.modelSelectB;
        const inputElement = isModelA ? this.modelNameA : this.modelNameB;
        
        const selectedValue = selectElement.value;
        
        if (selectedValue === 'custom') {
            // 选择自定义，高亮输入框
            inputElement.classList.add('custom-active');
            inputElement.focus();
            inputElement.placeholder = '请输入自定义模型名称';
        } else if (selectedValue) {
            // 选择预设模型
            inputElement.classList.remove('custom-active');
            inputElement.value = selectedValue;
            inputElement.placeholder = '或直接输入模型名称';
            this.saveConfigs();
        } else {
            // 清空选择
            inputElement.classList.remove('custom-active');
            inputElement.placeholder = '或直接输入模型名称';
        }
    }

    saveConfigs() {
        const configs = {
            apiUrlA: this.apiUrlA.value,
            modelNameA: this.modelNameA.value,
            apiKeyA: this.apiKeyA.value,
            apiUrlB: this.apiUrlB.value,
            modelNameB: this.modelNameB.value,
            apiKeyB: this.apiKeyB.value,
            systemPrompt: this.systemPrompt.value,
            systemPromptA: this.systemPromptA ? this.systemPromptA.value : '',
            systemPromptB: this.systemPromptB ? this.systemPromptB.value : '',
            systemSharedMode: this.systemSharedToggle.checked,
            userSharedMode: this.userSharedToggle.checked,
            // 保存下拉选择状态
            apiUrlSelectA: this.apiUrlSelectA.value,
            apiUrlSelectB: this.apiUrlSelectB.value,
            modelSelectA: this.modelSelectA.value,
            modelSelectB: this.modelSelectB.value
        };
        localStorage.setItem('modelConfigs', JSON.stringify(configs));
    }

    loadSavedConfigs() {
        const savedConfigs = localStorage.getItem('modelConfigs');
        if (savedConfigs) {
            const configs = JSON.parse(savedConfigs);
            this.apiUrlA.value = configs.apiUrlA || '';
            this.modelNameA.value = configs.modelNameA || '';
            this.apiKeyA.value = configs.apiKeyA || '';
            this.apiUrlB.value = configs.apiUrlB || '';
            this.modelNameB.value = configs.modelNameB || '';
            this.apiKeyB.value = configs.apiKeyB || '';
            this.systemPrompt.value = configs.systemPrompt || '';
            
            // 加载分离模式的系统提示词
            if (this.systemPromptA) this.systemPromptA.value = configs.systemPromptA || '';
            if (this.systemPromptB) this.systemPromptB.value = configs.systemPromptB || '';
            
            // 恢复切换状态
            if (configs.systemSharedMode !== undefined) {
                this.systemSharedToggle.checked = configs.systemSharedMode;
                this.toggleSystemPromptMode();
            }
            if (configs.userSharedMode !== undefined) {
                this.userSharedToggle.checked = configs.userSharedMode;
                this.toggleUserInputMode();
            }
            
            // 恢复下拉选择状态
            if (configs.apiUrlSelectA) {
                this.apiUrlSelectA.value = configs.apiUrlSelectA;
            }
            if (configs.apiUrlSelectB) {
                this.apiUrlSelectB.value = configs.apiUrlSelectB;
            }
            if (configs.modelSelectA) {
                this.modelSelectA.value = configs.modelSelectA;
            }
            if (configs.modelSelectB) {
                this.modelSelectB.value = configs.modelSelectB;
            }
            
            // 更新标题
            this.modelATitleEl.textContent = configs.modelNameA || '模型 A';
            this.modelBTitleEl.textContent = configs.modelNameB || '模型 B';
        }
    }

    async sendMessage() {
        // 验证输入
        if (!this.validateInputs()) {
            return;
        }

        // 禁用发送按钮
        this.sendBtn.disabled = true;
        const originalText = this.sendBtn.textContent;
        this.sendBtn.textContent = '发送中...';

        // 添加用户消息到历史
        const userMessage = this.userPrompt.value.trim();
        this.addToConversationHistory('A', 'user', userMessage);
        this.addToConversationHistory('B', 'user', userMessage);

        // 清空输入框
        this.userPrompt.value = '';

        // 并行调用两个模型
        const promises = [
            this.callModel('A'),
            this.callModel('B')
        ];

        try {
            await Promise.all(promises);
            this.hasActiveConversation = true;
        } catch (error) {
            console.error('发送消息过程中出现错误:', error);
        } finally {
            // 恢复按钮
            this.sendBtn.disabled = false;
            this.sendBtn.textContent = originalText;
        }
    }

    validateInputs(isFollowUp = false) {
        const requiredFields = [
            { element: this.apiUrlA, name: '模型A的API接口' },
            { element: this.modelNameA, name: '模型A的名称' },
            { element: this.apiKeyA, name: '模型A的API Key' },
            { element: this.apiUrlB, name: '模型B的API接口' },
            { element: this.modelNameB, name: '模型B的名称' },
            { element: this.apiKeyB, name: '模型B的API Key' },
            { element: this.userPrompt, name: isFollowUp ? '追问内容' : '用户提示词' }
        ];

        for (const field of requiredFields) {
            if (!field.element.value.trim()) {
                alert(`请填写${field.name}`);
                field.element.focus();
                return false;
            }
        }
        return true;
    }

    resetResults() {
        this.responseA.textContent = '';
        this.responseB.textContent = '';
        this.timeA.textContent = '';
        this.timeB.textContent = '';
        this.tokensA.textContent = '';
        this.tokensB.textContent = '';
        this.updateStatus('A', 'loading', '请求中...');
        this.updateStatus('B', 'loading', '请求中...');
    }

    updateStatus(model, type, text) {
        const statusEl = model === 'A' ? this.statusA : this.statusB;
        statusEl.className = `status ${type}`;
        statusEl.textContent = text;
    }

    autoCompleteApiUrl(inputElement) {
        let url = inputElement.value.trim();
        if (!url) return;

        // 常见的API地址自动补全
        const completions = {
            'https://openrouter.ai/api/v1': 'https://openrouter.ai/api/v1/chat/completions',
            'https://openrouter.ai/api/v1/': 'https://openrouter.ai/api/v1/chat/completions',
            'https://api.openai.com/v1': 'https://api.openai.com/v1/chat/completions',
            'https://api.openai.com/v1/': 'https://api.openai.com/v1/chat/completions'
        };

        if (completions[url]) {
            inputElement.value = completions[url];
            inputElement.style.backgroundColor = '#d4edda';
            setTimeout(() => {
                inputElement.style.backgroundColor = '';
            }, 1000);
        }
    }

    toggleConfig() {
        const isCollapsed = this.configContent.classList.contains('collapsed');
        if (isCollapsed) {
            this.configContent.classList.remove('collapsed');
            this.toggleConfigBtn.textContent = '收起配置';
        } else {
            this.configContent.classList.add('collapsed');
            this.toggleConfigBtn.textContent = '展开配置';
        }
    }

    // 对话历史管理方法
    addToConversationHistory(model, role, content) {
        const history = model === 'A' ? this.conversationHistoryA : this.conversationHistoryB;
        history.push({ role, content });
        this.updateConversationHistoryDisplay(model);
    }

    updateConversationHistoryDisplay(model) {
        const history = model === 'A' ? this.conversationHistoryA : this.conversationHistoryB;
        const historyElement = model === 'A' ? this.conversationHistoryElA : this.conversationHistoryElB;

        if (history.length === 0) {
            historyElement.innerHTML = '<div class="empty-state">等待开始对话...</div>';
            return;
        }

        historyElement.innerHTML = history.map(item => `
            <div class="history-item ${item.role}" onclick="navigator.clipboard.writeText('${item.content.replace(/'/g, "\\'")}')">
                <div class="role">${item.role === 'user' ? '👤 用户' : '🤖 助手'}</div>
                <div class="content">${item.content}</div>
            </div>
        `).join('');

        // 滚动到底部
        historyElement.scrollTop = historyElement.scrollHeight;
    }

    clearConversationHistory(model = null) {
        if (model === null || model === 'both') {
            this.conversationHistoryA = [];
            this.conversationHistoryB = [];
            this.updateConversationHistoryDisplay('A');
            this.updateConversationHistoryDisplay('B');
        } else if (model === 'A') {
            this.conversationHistoryA = [];
            this.updateConversationHistoryDisplay('A');
        } else if (model === 'B') {
            this.conversationHistoryB = [];
            this.updateConversationHistoryDisplay('B');
        }
    }


    startNewConversation() {
        this.clearConversationHistory('both');
        this.hasActiveConversation = false;
        this.timeA.textContent = '';
        this.timeB.textContent = '';
        this.tokensA.textContent = '';
        this.tokensB.textContent = '';
        this.updateStatus('A', 'ready', '准备就绪');
        this.updateStatus('B', 'ready', '准备就绪');
        this.userPrompt.focus();
    }

    async testConnection(model) {
        const isModelA = model === 'A';
        const apiUrl = isModelA ? this.apiUrlA.value : this.apiUrlB.value;
        const modelName = isModelA ? this.modelNameA.value : this.modelNameB.value;
        const apiKey = isModelA ? this.apiKeyA.value : this.apiKeyB.value;
        const testBtn = isModelA ? this.testBtnA : this.testBtnB;
        const statusEl = isModelA ? this.connectionStatusA : this.connectionStatusB;

        // 验证必填字段
        if (!apiUrl || !modelName || !apiKey) {
            statusEl.className = 'connection-status-small error';
            statusEl.textContent = '请填写完整的配置信息';
            return;
        }

        // 设置测试状态
        testBtn.disabled = true;
        testBtn.textContent = '🔄 测试中...';
        statusEl.className = 'connection-status-small testing';
        statusEl.textContent = '正在测试连接...';

        try {
            const response = await this.makeAPIRequest(apiUrl, modelName, apiKey, [
                { role: 'user', content: 'Hello' }
            ]);

            // 测试成功
            testBtn.textContent = '🔗 测试连接';
            statusEl.className = 'connection-status-small success';
            statusEl.textContent = '✅ 连接成功';

        } catch (error) {
            console.error(`模型${model}连接测试失败:`, error);
            testBtn.textContent = '🔗 测试连接';
            statusEl.className = 'connection-status-small error';
            statusEl.textContent = `❌ ${error.message}`;
        } finally {
            testBtn.disabled = false;
        }
    }

    async makeAPIRequest(apiUrl, modelName, apiKey, messages) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30秒超时

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': window.location.origin,
                    'X-Title': 'Model Comparison Tool'
                },
                body: JSON.stringify({
                    model: modelName,
                    messages: messages,
                    max_tokens: 4000,
                    temperature: 0.7
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // 检查响应类型
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                if (text.includes('<!DOCTYPE') || text.includes('<html>')) {
                    throw new Error('API返回了HTML页面，可能是CORS错误或API地址不正确');
                }
                throw new Error(`API返回了非JSON响应: ${contentType || '未知类型'}`);
            }

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMsg = errorData.error?.message || 
                               errorData.message || 
                               `HTTP ${response.status}: ${response.statusText}`;
                throw new Error(errorMsg);
            }

            return await response.json();

        } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                throw new Error('请求超时，请检查网络连接');
            }
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
                throw new Error('网络错误，可能是CORS问题或网络不通');
            }
            throw error;
        }
    }

    async callModel(model) {
        const isModelA = model === 'A';
        const apiUrl = isModelA ? this.apiUrlA.value : this.apiUrlB.value;
        const modelName = isModelA ? this.modelNameA.value : this.modelNameB.value;
        const apiKey = isModelA ? this.apiKeyA.value : this.apiKeyB.value;
        const timeEl = isModelA ? this.timeA : this.timeB;
        const tokensEl = isModelA ? this.tokensA : this.tokensB;

        const startTime = Date.now();

        try {
            // 构建消息数组
            const messages = [];
            
            // 添加系统提示词（仅在首次对话时）
            const history = isModelA ? this.conversationHistoryA : this.conversationHistoryB;
            if (history.length === 1) {
                let systemPromptContent = '';
                
                if (this.systemSharedToggle.checked) {
                    // 共用模式：使用共用的系统提示词
                    systemPromptContent = this.systemPrompt.value.trim();
                } else {
                    // 分离模式：使用各自的系统提示词
                    systemPromptContent = isModelA ? 
                        this.systemPromptA.value.trim() : 
                        this.systemPromptB.value.trim();
                }
                
                if (systemPromptContent) {
                    messages.push({
                        role: 'system',
                        content: systemPromptContent
                    });
                }
            }
            
            // 添加对话历史
            messages.push(...history.map(item => ({
                role: item.role,
                content: item.content
            })));

            // 调用API
            const data = await this.makeAPIRequest(apiUrl, modelName, apiKey, messages);
            
            const endTime = Date.now();
            const duration = endTime - startTime;
            
            // 获取回复内容
            const content = data.choices?.[0]?.message?.content || '无响应内容';
            
            // 添加助手回复到对话历史
            this.addToConversationHistory(model, 'assistant', content);
            
            // 显示元数据
            timeEl.textContent = `${duration}ms`;
            const tokens = data.usage?.total_tokens || 'N/A';
            tokensEl.textContent = `${tokens} tokens`;
            
            this.updateStatus(model, 'success', '完成');

        } catch (error) {
            console.error(`模型${model}调用失败:`, error);
            const errorMsg = `错误: ${error.message}`;
            
            // 将错误添加到对话历史
            this.addToConversationHistory(model, 'assistant', errorMsg);
            
            this.updateStatus(model, 'error', '失败');
            
            const endTime = Date.now();
            const duration = endTime - startTime;
            timeEl.textContent = `${duration}ms (失败)`;
        }
    }

    // 自定义API管理方法
    loadCustomApis() {
        const saved = localStorage.getItem('customApis');
        return saved ? JSON.parse(saved) : [];
    }

    saveCustomApis() {
        localStorage.setItem('customApis', JSON.stringify(this.customApis));
        this.updateDropdownOptions();
    }

    loadCustomModels() {
        const saved = localStorage.getItem('customModels');
        return saved ? JSON.parse(saved) : [];
    }

    saveCustomModels() {
        localStorage.setItem('customModels', JSON.stringify(this.customModels));
        this.updateDropdownOptions();
    }

    updateDropdownOptions() {
        // 更新API下拉选择
        [this.apiUrlSelectA, this.apiUrlSelectB].forEach(select => {
            // 保存当前选择
            const currentValue = select.value;
            
            // 清空选项，保留基础选项
            select.innerHTML = `
                <option value="">选择API接口...</option>
                <option value="https://api.openai.com/v1/chat/completions">OpenAI API</option>
                <option value="https://openrouter.ai/api/v1/chat/completions">OpenRouter API</option>
                <option value="https://api.anthropic.com/v1/messages">Anthropic Claude API</option>
                <option value="https://generativelanguage.googleapis.com/v1beta/models/">Google Gemini API</option>
            `;
            
            // 添加自定义API
            this.customApis.forEach(api => {
                const option = document.createElement('option');
                option.value = api.url;
                option.textContent = api.name;
                select.appendChild(option);
            });
            
            // 添加自定义选项
            const customOption = document.createElement('option');
            customOption.value = 'custom';
            customOption.textContent = '自定义...';
            select.appendChild(customOption);
            
            // 恢复选择
            select.value = currentValue;
        });

        // 更新模型下拉选择
        [this.modelSelectA, this.modelSelectB].forEach(select => {
            // 保存当前选择
            const currentValue = select.value;
            
            // 清空选项，保留基础选项
            select.innerHTML = `
                <option value="">选择模型...</option>
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="claude-3-5-sonnet-20241022">Claude 3.5 Sonnet</option>
                <option value="claude-3-opus-20240229">Claude 3 Opus</option>
                <option value="gemini-pro">Gemini Pro</option>
                <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
            `;
            
            // 添加自定义模型
            this.customModels.forEach(model => {
                const option = document.createElement('option');
                option.value = model.name;
                option.textContent = model.display || model.name;
                select.appendChild(option);
            });
            
            // 添加自定义选项
            const customOption = document.createElement('option');
            customOption.value = 'custom';
            customOption.textContent = '自定义...';
            select.appendChild(customOption);
            
            // 恢复选择
            select.value = currentValue;
        });
    }

    // API管理弹窗方法
    showApiManagement() {
        this.apiModal.style.display = 'flex';
        this.renderApiList();
        
        // 绑定添加API事件
        const addBtn = document.getElementById('add-api-btn');
        const newAddBtn = addBtn.cloneNode(true);
        addBtn.parentNode.replaceChild(newAddBtn, addBtn);
        
        newAddBtn.addEventListener('click', () => {
            const nameInput = document.getElementById('new-api-name');
            const urlInput = document.getElementById('new-api-url');
            
            const name = nameInput.value.trim();
            const url = urlInput.value.trim();
            
            if (!name || !url) {
                alert('请填写API名称和地址');
                return;
            }
            
            // 检查是否已存在
            if (this.customApis.some(api => api.name === name || api.url === url)) {
                alert('API名称或地址已存在');
                return;
            }
            
            this.customApis.push({ name, url });
            this.saveCustomApis();
            this.renderApiList();
            
            // 清空输入框
            nameInput.value = '';
            urlInput.value = '';
        });
    }

    hideApiManagement() {
        this.apiModal.style.display = 'none';
    }

    renderApiList() {
        const apiList = document.getElementById('api-list');
        
        if (this.customApis.length === 0) {
            apiList.innerHTML = '<div class="empty-list">暂无自定义API</div>';
            return;
        }
        
        apiList.innerHTML = this.customApis.map((api, index) => `
            <div class="item-row" data-index="${index}">
                <div class="item-info">
                    <div class="item-name">${api.name}</div>
                    <div class="item-value">${api.url}</div>
                </div>
                <div class="edit-form">
                    <input type="text" class="edit-name" value="${api.name}" placeholder="API名称">
                    <input type="text" class="edit-url" value="${api.url}" placeholder="API地址">
                    <button class="save-btn">保存</button>
                    <button class="cancel-btn">取消</button>
                </div>
                <div class="item-actions">
                    <button class="edit-btn">编辑</button>
                    <button class="delete-btn">删除</button>
                </div>
            </div>
        `).join('');
        
        // 绑定编辑和删除事件
        apiList.addEventListener('click', (e) => {
            const row = e.target.closest('.item-row');
            const index = parseInt(row.dataset.index);
            
            if (e.target.classList.contains('edit-btn')) {
                row.classList.add('editing');
            } else if (e.target.classList.contains('cancel-btn')) {
                row.classList.remove('editing');
            } else if (e.target.classList.contains('save-btn')) {
                const name = row.querySelector('.edit-name').value.trim();
                const url = row.querySelector('.edit-url').value.trim();
                
                if (!name || !url) {
                    alert('请填写API名称和地址');
                    return;
                }
                
                this.customApis[index] = { name, url };
                this.saveCustomApis();
                this.renderApiList();
            } else if (e.target.classList.contains('delete-btn')) {
                if (confirm('确定要删除这个API吗？')) {
                    this.customApis.splice(index, 1);
                    this.saveCustomApis();
                    this.renderApiList();
                }
            }
        });
    }

    // 模型管理弹窗方法
    showModelManagement() {
        this.modelModal.style.display = 'flex';
        this.renderModelList();
        
        // 绑定添加模型事件
        const addBtn = document.getElementById('add-model-btn');
        const newAddBtn = addBtn.cloneNode(true);
        addBtn.parentNode.replaceChild(newAddBtn, addBtn);
        
        newAddBtn.addEventListener('click', () => {
            const nameInput = document.getElementById('new-model-name');
            const displayInput = document.getElementById('new-model-display');
            
            const name = nameInput.value.trim();
            const display = displayInput.value.trim() || name;
            
            if (!name) {
                alert('请填写模型名称');
                return;
            }
            
            // 检查是否已存在
            if (this.customModels.some(model => model.name === name)) {
                alert('模型名称已存在');
                return;
            }
            
            this.customModels.push({ name, display });
            this.saveCustomModels();
            this.renderModelList();
            
            // 清空输入框
            nameInput.value = '';
            displayInput.value = '';
        });
    }

    hideModelManagement() {
        this.modelModal.style.display = 'none';
    }

    renderModelList() {
        const modelList = document.getElementById('model-list');
        
        if (this.customModels.length === 0) {
            modelList.innerHTML = '<div class="empty-list">暂无自定义模型</div>';
            return;
        }
        
        modelList.innerHTML = this.customModels.map((model, index) => `
            <div class="item-row" data-index="${index}">
                <div class="item-info">
                    <div class="item-name">${model.display || model.name}</div>
                    <div class="item-value">${model.name}</div>
                </div>
                <div class="edit-form">
                    <input type="text" class="edit-name" value="${model.name}" placeholder="模型名称">
                    <input type="text" class="edit-display" value="${model.display || ''}" placeholder="显示名称">
                    <button class="save-btn">保存</button>
                    <button class="cancel-btn">取消</button>
                </div>
                <div class="item-actions">
                    <button class="edit-btn">编辑</button>
                    <button class="delete-btn">删除</button>
                </div>
            </div>
        `).join('');
        
        // 绑定编辑和删除事件
        modelList.addEventListener('click', (e) => {
            const row = e.target.closest('.item-row');
            const index = parseInt(row.dataset.index);
            
            if (e.target.classList.contains('edit-btn')) {
                row.classList.add('editing');
            } else if (e.target.classList.contains('cancel-btn')) {
                row.classList.remove('editing');
            } else if (e.target.classList.contains('save-btn')) {
                const name = row.querySelector('.edit-name').value.trim();
                const display = row.querySelector('.edit-display').value.trim();
                
                if (!name) {
                    alert('请填写模型名称');
                    return;
                }
                
                this.customModels[index] = { name, display: display || name };
                this.saveCustomModels();
                this.renderModelList();
            } else if (e.target.classList.contains('delete-btn')) {
                if (confirm('确定要删除这个模型吗？')) {
                    this.customModels.splice(index, 1);
                    this.saveCustomModels();
                    this.renderModelList();
                }
            }
        });
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    window.modelComparator = new ModelComparator();
});

// 添加一些实用功能
document.addEventListener('keydown', (e) => {
    // Ctrl+Enter 或 Cmd+Enter 快速发送
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const comparator = window.modelComparator;
        if (comparator) {
            if (comparator.userSharedToggle.checked) {
                // 共用模式
                const sendBtn = document.getElementById('send-btn');
                if (!sendBtn.disabled) {
                    sendBtn.click();
                }
            } else {
                // 分离模式：检查当前焦点在哪个输入框
                const activeElement = document.activeElement;
                if (activeElement.id === 'user-prompt-a') {
                    const sendBtnA = document.getElementById('send-btn-a');
                    if (!sendBtnA.disabled) {
                        sendBtnA.click();
                    }
                } else if (activeElement.id === 'user-prompt-b') {
                    const sendBtnB = document.getElementById('send-btn-b');
                    if (!sendBtnB.disabled) {
                        sendBtnB.click();
                    }
                } else {
                    // 默认同时发送
                    const sendBothBtn = document.getElementById('send-both-btn');
                    if (!sendBothBtn.disabled) {
                        sendBothBtn.click();
                    }
                }
            }
        }
    }
});

// 复制功能已集成到对话历史中
