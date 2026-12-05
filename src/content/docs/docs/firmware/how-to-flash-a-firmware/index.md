---
title: "How to Flash Firmware"
---

Install firmware to update your keyboard or apply changes from a configuration repository. For everyday key changes, see [Update Keymaps](../../setup/keymap/how-to-update-keymaps/).

## Choose a firmware file

- For official firmware, download the matching `.uf2` from [Ferris Sweep Pro](https://github.com/nxtkb/Sweep-Pro/releases/latest) or [Ferris Sweep](https://github.com/nxtkb/zmk-config-4-ferris-sweep/releases/latest). Verify it against `SHA256SUMS.txt` on the release page.
- For custom firmware, download the `.uf2` from GitHub Actions in your configuration fork or [build it locally](../build-your-own-firmware/).

Choose the image for the half you are updating. For Sweep Pro, match the left image to the presence of an e-ink display and the right image to the presence of a trackpad. The [Sweep Pro hardware table](../../setup/ferris-sweep-pro/#hardware-and-versions) lists the filenames.

## Update over Bluetooth in the NXTKB App

Bluetooth updates require a compatible bootloader and a DFU entry in the firmware currently installed on the selected half. If that half cannot enter Bluetooth DFU, use the USB steps below.

1. Keep the selected half powered. In the [NXTKB Android App](/app/), open **Firmware**, select the keyboard model, then choose an official image or **Choose a UF2 file**. Select the exact hardware variant and tap **Continue**.
2. When the App prompts you, put only that half into AdaDFU. Hold the factory `Q` + `W` + `E` positions on the left or `I` + `O` + `P` positions on the right for about three seconds.
3. Tap **Find AdaDFU**, confirm that the device is the half you just put into DFU, then tap **Confirm and flash**. Keep the keyboard powered until the App reports that verification passed.
4. If the keyboard still has not resumed normal operation a few seconds after verification, press Reset once on the updated half. Repeat for the other half if needed.

## Update over USB

1. Connect the half you want to update to your computer with a USB data cable.
2. Double-press its Reset button to open the `NICENANO` bootloader drive. A key mapped to `&bootloader` can also open the drive.
3. Copy the matching `.uf2` to the drive. Wait for the drive to disappear and the half to reboot. Repeat for the other half if needed.

## Clear saved settings

Reserve `settings_reset.uf2` for an intentional reset of saved settings, including Bluetooth pairings and saved Studio edits on that controller. After clearing settings, flash the matching keyboard firmware over USB and pair again as needed.
