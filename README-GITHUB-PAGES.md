# GitHub Pages 发布说明

这个文件夹是作品集的线上发布版。它是从本地可编辑版本复制出来的静态副本。

## 发布步骤

1. 在 GitHub 新建一个公开仓库。
2. 把本文件夹里的所有内容上传到仓库根目录，不要只上传外层文件夹。
3. 进入仓库 `Settings` -> `Pages`。
4. `Build and deployment` 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`，保存。
6. 等待 GitHub Pages 构建完成后，访问：

```text
https://你的用户名.github.io/仓库名/
```

## 更新方式

继续在本地版本编辑。需要更新线上网站时，重新生成这个发布文件夹，然后覆盖上传到 GitHub 仓库即可。

## 注意

GitHub Pages 是静态托管，不能保存线上编辑内容。所以发布版隐藏了编辑入口；本地 `http://127.0.0.1:4173/` 仍然保留可视化编辑功能。
