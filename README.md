# Yaowen's little nest

这是源码仓库。发布后，点博客导航栏的「写作」即可管理文章、图片和站点设置。日常使用见 [后台说明](admin/README.md)。

## 首次部署

1. 用同一个 GitHub 个人账号创建两个空仓库，均使用 main 分支。源码仓库名可自定，例如 blog-source。网站仓库必须命名为「用户名.github.io」，建议公开。两个仓库都不勾选自动添加 README、许可证或 .gitignore。
2. 在 GitHub 创建一个 Fine-grained personal access token，仅选**网站仓库**，授予 Contents 读写。在源码库的 Settings → Secrets and variables → Actions 添加名为 DEPLOY_TOKEN 的仓库密钥，值为这个令牌。不要将令牌写进文件。
3. 将本地源码仓库推到新建的源码库。工作流会自动识别源码库和所有者，构建并覆盖同账号下「用户名.github.io」仓库的 main 分支。请确保这是新建的专用空仓库。
4. 待源码库 Actions 中 deploy 成功后，在网站仓库 Settings → Pages 选择 Deploy from a branch，分支 main，目录 / (root)。等待网站发布。
5. 为写作单独创建一个仅能读写**源码仓库** Contents 的 Fine-grained Token。访问新网站的 /admin/，使用它登录。在「文章管理」中编辑置顶的 Introboard 或新建文章。在「站点设置」里可以更换头像、简介、公告板封面及欢迎页图文。

## 两份本地文件

- friend-blog-source 是唯一需要编辑的源码，包含 Markdown、VuePress、后台和自动发布流程。
- friend-blog-pages 是本地预览构建的静态文件。首次上线请让源码仓库的 Actions 生成正式网站，不必手动推送这份预览。后续部署会替换网站仓库的 main 分支历史。

## 本机预览

使用 Node.js 22 及 pnpm 10。运行 `pnpm install --frozen-lockfile`、`pnpm docs:build`、`pnpm docs:preview`。未绑定时后台只显示提示，不会请求任何 GitHub 仓库。正式部署时由 GitHub Actions 自动传入 VITE_BLOG_REPO，值为「账号/源码库名」，不包含密钥。
