# AI Model Comparison Tool | AI模型对比工具

<div align="center">

[English](#english) | [中文](#chinese)

A beautiful and intuitive web application for comparing AI model responses side-by-side.

一个美观直观的网页应用，用于并排对比不同AI模型的响应效果。

![Demo](https://img.shields.io/badge/demo-live-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow)

</div>

---

## English

### 🚀 Features

- **🔄 Side-by-Side Comparison**: Compare responses from two different AI models simultaneously
- **💬 Multi-turn Conversations**: Support for follow-up questions with conversation history
- **🎨 Beautiful Interface**: Modern, responsive design that works on desktop and mobile
- **📊 Detailed Metrics**: Display response time, token usage, and other metadata
- **📝 Conversation History**: Complete conversation records with context continuity
- **💾 Configuration Persistence**: Auto-save API configurations (excluding sensitive keys)
- **🔗 Connection Testing**: One-click API configuration validation
- **⌨️ Keyboard Shortcuts**: Ctrl+Enter for quick comparisons
- **📋 One-Click Copy**: Double-click any response to copy to clipboard

### 🛠️ How to Use

#### 1. Configure Models
- Fill in API endpoints, model names, and API keys for both sides
- Supports OpenAI-compatible API interfaces
- Test connections with the built-in validator

#### 2. Set Up Prompts
- **System Prompt** (optional): Define the model's role and behavior
- **User Prompt** (required): Your specific question or task to test

#### 3. Start Comparison
- Click "Start Comparison" or use Ctrl+Enter shortcut
- The system will call both models in parallel and display results

#### 4. Follow-up Questions
- After initial comparison, use "Continue Asking" feature
- Enter follow-up content, system will use complete conversation history
- Support multiple rounds of continuous dialogue

#### 5. Manage Conversations
- View complete conversation history
- Use "New Conversation" to start fresh topics
- Double-click any response to copy quickly

### 📝 API Configuration Examples

#### OpenAI Official API
```
API Endpoint: https://api.openai.com/v1/chat/completions
Model Name: gpt-4 or gpt-3.5-turbo
API Key: Your OpenAI API Key
```

#### OpenRouter (Recommended)
```
API Endpoint: https://openrouter.ai/api/v1/chat/completions
Model Name: openai/gpt-4o-mini
API Key: Your OpenRouter API Key
```

#### Other Compatible Services
Supports any OpenAI-compatible API services such as:
- Azure OpenAI
- Local deployed model services
- Third-party API proxy services

### 🔧 Technical Features

- **Pure Frontend**: No backend server required, runs entirely in browser
- **Security**: API keys used locally only, never saved or transmitted
- **Responsive Design**: Adapts to different screen sizes
- **Error Handling**: Comprehensive error messages and status indicators

### 🚀 Getting Started

Simply open `index.html` in your browser to start using the tool!

### 📋 Usage Tips

1. **API Key Security**: Keep your API keys safe, avoid using in public places
2. **Network Environment**: Ensure access to respective API services
3. **Browser Compatibility**: Use modern browsers (Chrome, Firefox, Safari, Edge)
4. **Quick Copy**: Double-click response content to copy to clipboard

### 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Chinese

### 🚀 功能特点

- **🔄 并行对比**: 同时调用两个不同的AI模型，快速对比响应
- **💬 多轮对话**: 支持追问功能，基于对话历史继续提问
- **🎨 美观界面**: 现代化的响应式设计，支持桌面和移动设备
- **📊 详细信息**: 显示响应时间、token使用量等元数据
- **📝 对话历史**: 完整显示对话记录，支持上下文连续对话
- **💾 配置保存**: 自动保存API配置（不包含密钥）
- **🔗 连接测试**: 一键测试API配置是否正确
- **⌨️ 快捷操作**: 支持Ctrl+Enter快速开始对比
- **📋 一键复制**: 双击响应内容即可复制

### 🛠️ 使用方法

#### 1. 配置模型
- 在左右两侧分别填入API接口链接、模型名称和API密钥
- 支持OpenAI兼容的API接口
- 使用内置验证器测试连接

#### 2. 输入提示词
- **系统提示词**（可选）：设定模型的角色和行为
- **用户提示词**（必填）：您要测试的具体问题或任务

#### 3. 开始对比
- 点击"开始对比"按钮或使用Ctrl+Enter快捷键
- 系统会并行调用两个模型并显示结果

#### 4. 追问功能
- 完成首次对比后，可以使用"继续追问"功能
- 输入追问内容，系统会基于完整对话历史调用模型
- 支持多轮连续对话，深度对比模型表现

#### 5. 管理对话
- 查看完整的对话历史记录
- 使用"新对话"按钮开始全新话题
- 双击任意回复内容快速复制

### 📝 API配置示例

#### OpenAI官方API
```
API接口: https://api.openai.com/v1/chat/completions
模型名称: gpt-4 或 gpt-3.5-turbo
API密钥: 您的OpenAI API Key
```

#### OpenRouter（推荐）
```
API接口: https://openrouter.ai/api/v1/chat/completions
模型名称: openai/gpt-4o-mini
API密钥: 您的OpenRouter API Key
```

#### 其他兼容服务
支持任何OpenAI兼容的API服务，如：
- Azure OpenAI
- 本地部署的模型服务
- 第三方API代理服务

### 🔧 技术特性

- **纯前端实现**: 无需后端服务器，直接在浏览器中运行
- **安全性**: API密钥仅在本地使用，不会被保存或传输
- **响应式设计**: 自适应不同屏幕尺寸
- **错误处理**: 完善的错误提示和状态显示

### 🚀 开始使用

直接在浏览器中打开 `index.html` 文件即可开始使用！

### 📋 使用提示

1. **API密钥安全**: 请妥善保管您的API密钥，不要在公共场所使用
2. **网络环境**: 确保能够访问相应的API服务
3. **浏览器兼容**: 建议使用现代浏览器（Chrome、Firefox、Safari、Edge）
4. **快捷操作**: 双击响应内容可快速复制到剪贴板

### 🤝 贡献

欢迎贡献代码！请随时提交Pull Request。

### 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

<div align="center">

**Made with ❤️ for AI enthusiasts**

**为AI爱好者用心制作**

</div>