# 暖光和声·能量提振

打开 index.html 可以预览。点击歌曲展开 Apple Music 官方播放器，再点播放器内的播放键。试听和完整播放取决于 Apple Music 的地区与账号权限。

## 发布到 GitHub Pages

1. 解压 ZIP，把其中的文件和 assets 文件夹放到 GitHub 仓库根目录。index.html 应和 README.md 在同一层。
2. 在仓库中进入 Settings → Pages。将来源设为 Deploy from a branch，选择 main 和 /(root)，然后保存。
3. 发布完成后，Pages 设置页会显示公开网址。

## 使用你有权公开发布的音频

把音频放进 assets 文件夹，然后在 tracks.js 的对应歌曲条目里加入 `"file": "./assets/文件名.mp3"`。页面会在点选该歌曲时直接用浏览器播放器播放。可使用浏览器支持的 MP3、M4A 或带音轨的 MP4。
