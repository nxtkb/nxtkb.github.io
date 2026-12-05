---
title: "如何刷写固件"
---

升级键盘或应用配置仓库中的改动时，需要刷写固件。日常改键见[更新键位映射](../../setup/keymap/how-to-update-keymaps/)。

## 选择固件文件

- 官方固件可从 [Ferris Sweep Pro](https://github.com/nxtkb/Sweep-Pro/releases/latest) 或 [Ferris Sweep](https://github.com/nxtkb/zmk-config-4-ferris-sweep/releases/latest) 下载对应的 `.uf2`，并用发布页的 `SHA256SUMS.txt` 校验。
- 自定义固件可从自己 fork 仓库的 GitHub Actions 下载 `.uf2`，或[在本地构建](../build-your-own-firmware/)。

按要更新的半边选择镜像。Sweep Pro 左半按有无墨水屏选包，右半按有无触控板选包。文件名见 [Sweep Pro 硬件版本表](../../setup/ferris-sweep-pro/#硬件与版本)。

## 在 NXTKB App 中通过蓝牙升级

蓝牙升级要求所选半边的启动程序兼容，并且当前安装的固件能进入蓝牙 DFU。如果该半边无法进入蓝牙 DFU，请用下面的 USB 步骤更新。

1. 保持所选半边通电。在 [NXTKB Android App](/zh/app/) 打开**固件**页，选择键盘型号，再选官方镜像或点**选择 UF2 文件**。选好对应的硬件型号后点**继续**。
2. 等 App 提示后，只将所选半边切到 AdaDFU。左半同时按住出厂 `Q`、`W`、`E` 的位置约三秒，右半使用出厂 `I`、`O`、`P` 的位置。
3. 点**查找 AdaDFU**，确认是刚切换模式的半边，再点**确认并刷写**。保持键盘通电，等 App 提示校验通过。
4. 校验通过后，如果键盘等了几秒仍未恢复，单按一次已刷写半边的 Reset。需要更新另一半时，再重复上述步骤。

## 通过 USB 更新

1. 用 USB 数据线将要更新的半边接到电脑。
2. 双击这半边的 Reset，打开 `NICENANO` 启动盘。配置了 `&bootloader` 的按键也可以打开启动盘。
3. 将对应的 `.uf2` 复制到启动盘，等待启动盘消失、该半边重启。需要更新另一半时，再重复上述步骤。

## 清除已保存设置

需要主动清除设置时才使用 `settings_reset.uf2`。它会清除该控制器上保存的设置，包括蓝牙配对和已保存的 Studio 改键。清除后通过 USB 刷回对应的键盘固件，再按需重新配对。
