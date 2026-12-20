# Xi Wang · Academic Pages

基于 https://github.com/academicpages/academicpages.github.io 的英文个人主页，保留原始 MIT 许可。照片来源 https://seng.hkust.edu.hk/about/people/faculty/xi-wang ，照片不在代码许可范围内。

## 更新已有站点
目标为 https://vancywx.github.io/ 。在已有 vancywx/vancywx.github.io 仓库中，从默认分支新建分支，先保留旧站备份。把模板文件（包括 .github/workflows/jekyll.yml）放在仓库根目录。核对旧站入口 index.html 或 index.md 与新首页 _pages/about.html 是否冲突，保留原有论文附件、域名文件与其他仍在使用的链接。不要覆盖 .git 目录。确认后合并至 main 或 master，使用 Settings → Pages → GitHub Actions 部署。

## 维护
- _data/interests.yml 统一维护七个方向的英文名称、次序和介绍，首页与论文菜单共用该文件。
- _data/papers.yml 每篇论文仅一条。id 唯一，kind 填 J 或 C。topics 填全部相关方向，featured 填其中要在精选中展示的方向，多个键用空格分隔。可用键为 Models、Supervision、Cancer、Vision、Pathology、Longitudinal、Networks。不设标签时填空字符串，仍可在 All papers 中查看。精选按文件顺序展示，全部按年份倒序。
- url 填论文地址，尚未核对 DOI 的记录使用按标题检索的链接。code 可留空。Xi Wang 自动加粗，共同一作姓名后加 *，通讯作者姓名后加 †。
- _data/navigation.yml 管理导航，锚点应与页面标题的 id 一致。
- _config.yml 管理姓名、职称、单位与邮箱，更换邮箱时同步修改正文。
- images/xi.jpg 为头像。
- 本地预览需 Ruby 3.3、Bundler 和 Node.js。运行以下命令后访问 http://localhost:4000/ 。
```bash
bundle install
npx --yes uglify-js assets/js/plugins/jquery.greedy-navigation.js assets/js/_main.js assets/js/theme.js -c -m -o assets/js/main.min.js
bundle exec jekyll serve
```

首页精选中设置 topic_only: true 的论文仅在筛选对应方向或查看全部时显示。超过九位作者的完整名单可通过 All authors 展开。
