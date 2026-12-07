# AquaBle

Home Assistant integration for Chihiros aquarium LED lights and dosing pumps over Bluetooth Low Energy.

Chihiros lights and dosing pumps run their own schedules on internal microcontrollers rather than behaving like simple on/off switches. AquaBle stores schedules in Home Assistant as the source of truth, pushes them to the hardware over BLE, exposes telemetry as standard sensors, and includes custom Lovelace cards for managing schedules, dosing, and manual control.

*Based on [Chihiros LED Control](https://github.com/TheMicDiet/chihiros-led-control) by Michael Dietrich.*

## Features

- **Native HA Bluetooth:** Uses Home Assistant's Bluetooth stack, local adapters, and ESPHome Bluetooth proxies with automatic reconnects.
- **24-hour ramp curves:** Custom SVG chart showing sunrise, peak hold, sunset, and moonlight transitions with a current-time marker.
- **Visual schedule management:** Add, edit, and delete individual light schedule slots directly from the dashboard card.
- **Light sync:** Mirror one master light's schedules and commands to other lights of the same model.
- **Doser scheduling:** Configure per-head targets, run times, and active weekdays directly on the pump microcontroller.
- **4-head doser monitoring:** Daily dosed volume vs target progress bars, per-head schedule toggles, and manual dosing controls.
- **Local brightness interpolation:** Real-time per-channel brightness sensors computed locally every second without polling over Bluetooth.
- **Automatic card registration:** Both Lovelace dashboard cards are registered automatically when the integration is installed.

---

## Supported Devices

### Dosing Pumps
- **Chihiros Doser Series** (2/4-head dosing pump)

### LED Lights
- **WRGB Series**: WRGB, WRGB II, WRGB II Pro, WRGB II Slim, WRGB VIVID III
- **Commander Series**: Commander 1, Commander 4
- **Other Models**: A II, C II, C II RGB, Z-Light Tiny, Universal WRGB, Tiny Terrarium Egg

---

## Custom Dashboard Cards

AquaBle includes two Lovelace dashboard cards so you do not need the vendor app for day-to-day control.

| Overview | Edit Dose-head |
| --- | --- |
| ![AquaBle Device Cards - Overview](./assets/overview.png) | ![AquaBle Doser Card - Head Monitoring & Control](./assets/doser_head.png) | 

### 1. Dosing Pump Card (`aquable-doser-card`)

Controls and monitors a 4-head dosing pump:
- Daily dosed volume vs target volume for each head, with progress bars and completion percentages.
- Per-head toggles to enable or disable scheduled dosing.
- Manual dosing buttons (`+1.0 mL`, `+5.0 mL`, or a custom volume) with confirmation.
- Per-head schedule editor for daily target volume, run time (`HH:MM`), and active weekdays.

| Add Schedule | Edit Schedule | Manual Control |
| --- | --- | --- | 
| ![AquaBle Light Card - Add Schedule](./assets/light_add-schedule.png) | ![AquaBle Light Card - Edit Schedule](./assets/light_edit-schedule.png) | ![AquaBle Light Card - Manual Control](./assets/light_manual-control.png)|

### 2. Light Schedule & Control Card (`aquable-light-card`)

Manages 24-hour light schedules and manual brightness:
- SVG ramp profile across all colour channels (Red, Green, Blue, White) with a current-time marker.
- List of active schedule slots showing start/end times, ramp durations, active weekdays, and channel percentages.
- Click any slot to edit its parameters or delete it from device memory.
- Controls for dawn/dusk times, ramp duration (0-120 min), active weekdays, and per-channel peak levels (0-100%).
- Manual mode tab with per-channel sliders and mode switching (Auto, Manual, Off).

---

## Dashboard Card Setup

AquaBle automatically registers both custom cards as Lovelace resources when the integration is installed.

### Adding Cards via the UI
1. Open your Home Assistant dashboard and click **Edit Dashboard** (top-right menu).
2. Click **+ Add Card** and search for:
   - **AquaBle Light Schedule Card** (for LED lights)
   - **AquaBle Dosing Pump Card** (for dosing pumps)
3. For multiple devices of the same type you can force the card to reference a specific device by entering the 'Active Schedule' entity ID into the card yaml.
   ```
   type: custom:aquable-light-card
   entity: sensor.wrgb_ii_pro_left_active_schedules
   ```

### Adding Cards via YAML

```yaml
# Light Schedule & Ramp Card
type: custom:aquable-light-card
entity: sensor.wrgb_ii_pro_active_schedules

# Dosing Pump Card
type: custom:aquable-doser-card
entity: sensor.chihiros_doser_head_1_dosed_today
```

> **Tip:** If the custom card does not appear immediately after installation, perform a hard refresh in your browser (`Ctrl+F5` or `Cmd+Shift+R`) to reload the Lovelace frontend cache.

---

## Device Telemetry & Exposed Entities

### A. Dosing Pump (`DYDOS` / `DYDOSE`)
- **Telemetry Sources**:
  - `0x0A`: Handshake acknowledgement and battery level.
  - `0xFE`: Per-head operating mode (`Daily`, `Disabled`, etc.), daily schedule run times, volume dosed today (in tenths of a mL), and target volumes.
  - `0x1E`: Lifetime total dosed volume across all 4 pump heads.
- **Exposed Entities**:
  - `sensor.<device>_head_1_dosed_today` .. `head_4_dosed_today`: Volume dispensed today (mL).
  - `sensor.<device>_head_1_target_dose` .. `head_4_target_dose`: Configured daily target (mL).
  - `sensor.<device>_head_1_schedule_time` .. `head_4_schedule_time`: Configured run time (`HH:MM`).
  - `sensor.<device>_head_1_mode` .. `head_4_mode`: Current operating mode (`daily`, `disabled`, etc.).
  - `sensor.<device>_head_1_lifetime_total` .. `head_4_lifetime_total`: Cumulative lifetime volume dispensed (mL).

### B. LED Light Devices (`DYWPR`, `DYNW`, `DYSIL`, `DYU`, etc.)
- **Telemetry & Storage Model**:
  - Home Assistant stores full schedule definitions in `ConfigEntry.options` as the source of truth.
  - Periodic BLE polling reads `0xFE` notifications to verify device clock synchronisation.
- **Exposed Entities**:
  - `sensor.<device>_active_schedules`: Reports active schedule count as state with structured schedule definitions in attributes (`sunrise`, `sunset`, `ramp_up_minutes`, `weekdays`, `channel_brightness`).
  - `sensor.<device>_hardware_sync`: Reports synchronisation state (`synced`) and internal device clock (`device_time`).
  - `sensor.<device>_channel_red_live_brightness` (and green, blue, white): Real-time interpolated brightness percentage (0–100%) updated every second.

---

## Installation

### Via HACS (Recommended)

1. Open **HACS** in your Home Assistant instance.
2. Navigate to **Integrations**.
3. Open the top-right menu and select **Custom repositories**.
4. Add the repository URL: `https://github.com/caleb-venner/AquaBle`
5. Select category: **Integration** and click **Add**.
6. Locate **AquaBle** in the integration list and click **Download**.
7. Restart Home Assistant.

### Manual Installation

1. Download the latest release from the repository.
2. Copy the `custom_components/aquable` directory into your Home Assistant `<config>/custom_components/` directory.
3. Restart Home Assistant.

---

## Configuration

1. Go to **Settings > Devices & Services**.
2. Home Assistant automatically discovers nearby Chihiros BLE devices within range of your host or ESPHome Bluetooth proxies.
3. Click **Configure** on the discovered device card (or click **+ Add Integration**, search for **AquaBle**, and select your device).
4. Complete the setup flow.

### Light Sync (optional)

If you have several lights of the same model over one tank, you can set one as the **master** and mirror its commands to the others (**slaves**).

1. Go to **Settings > Devices & Services > AquaBle**.
2. On the master light's entry, click **Configure**.
3. Under **Synchronise with these lights**, select the lights to keep in sync, then click **Submit**.

Commands sent to the master are then repeated on each selected light:

- adding, editing, deleting, and clearing schedules (the master's stored schedules are also copied to the slaves)
- manual brightness (`aquable.light_set_manual_mode`)
- mode changes (`aquable.light_set_mode`)

Notes:
- Lights only: dosing pumps cannot be synced and have no **Configure** option.
- Same model only: only lights matching the master's model are listed.
- One-way sync: send commands to the master; commands sent directly to a slave are not copied back to the master or other slaves.
- If a slave is out of range when a command is sent, it is skipped with a warning in the log while the master still updates.

---

## Actions / Services (Automation Reference)

Use these Home Assistant Actions (Services) in your Automations and Scripts for automated aquarium control:

### Doser Actions
- **`aquable.doser_set_daily_dose_sequence`**: Program a daily dosing schedule to an individual pump head.
  - Parameters: `device_id`, `head_index` (1–4), `volume_ml`, `hour` (0–23), `minute` (0–59), `weekdays` (optional list of day names).
- **`aquable.doser_manual_dose`**: Trigger an immediate one-shot dose on a specific pump head.
  - Parameters: `device_id`, `head_index` (1–4), `volume_ml` (e.g. `2.5`).

### Light Actions
- **`aquable.light_set_auto_schedule`**: Add a new schedule slot or update an existing schedule slot (when providing `schedule_index`).
  - Parameters: `device_id`, `schedule_index` (optional, 0-based), `sunrise_hour`, `sunrise_minute`, `sunset_hour`, `sunset_minute`, `ramp_up_minutes` (1–180), `red`, `green`, `blue`, `white`, `weekdays`.
- **`aquable.light_delete_auto_schedule`**: Delete a specific schedule slot from hardware memory and configuration storage.
  - Parameters: `device_id`, `schedule_index` (0-based).
- **`aquable.light_set_manual_mode`**: Override schedules with static PWM brightness levels.
  - Parameters: `device_id`, `red`, `green`, `blue`, `white` (0–100%).
- **`aquable.light_set_mode`**: Switch operational state between `auto`, `manual`, and `off`.
  - Parameters: `device_id`, `mode`.
- **`aquable.light_clear_schedules`**: Clear all auto-schedules from the fixture's non-volatile memory.
  - Parameters: `device_id`.

---

## Protocol Specification

Detailed reverse-engineering documentation for Chihiros BLE devices is maintained in [BLE_Protocol.md](BLE_Protocol.md). This covers:
- Nordic UART Service (NUS) GATT UUIDs and CCCD notification subscriptions.
- Binary UART framing, command preamble families (`0x5A`, `0xA5`, `0x5B`), and length headers.
- Message ID sequencing, rollover rules, and `0x5A` byte avoidance algorithms.
- XOR checksum computation.
- Dosing pump 8-step configuration workflows and 1-byte / 2-byte volume encodings.
- Full annotated telemetry packet trace tables.

---
## Architecture Overview

AquaBle integrates Chihiros aquarium equipment into Home Assistant over Bluetooth Low Energy (BLE) using Nordic UART Service (NUS).

```text
+------------------------------------------------------------------------------+
|                        Home Assistant (Source of Truth)                      |
|                                                                              |
|  1. ConfigEntry Options: stores light schedule definitions.                  |
|  2. Local Interpolation: computes live channel brightness every second.      |
|  3. Lovelace Cards: aquable-light-card and aquable-doser-card.               |
|  4. BLE Dispatch & 5-Min Poll: sends UART frames and checks telemetry        |
|     (0xFE / 0x1E) and device clock sync.                                     |
+--------------------------------------+---------------------------------------+
                                       |
                                   BLE / NUS
                                       v
+------------------------------------------------------------------------------+
|                            Device Hardware (Microcontroller)                 |
|  - Light: runs stored keyframe ramp points via PWM.                          |
|  - Doser: tracks daily dosed volume, schedule times, and lifetime totals.    |
+------------------------------------------------------------------------------+
```

---

## Support & Issues

For bugs, questions, or feature requests, open an issue on [GitHub Issues](https://github.com/caleb-venner/AquaBle/issues).

## Legal Notice

This project is not affiliated with, endorsed by, or approved by Chihiros Aquatic Studio or Shanghai Ogino Biotechnology Co., Ltd. It is an independent open-source project developed through reverse engineering and community contributions.

## Licence

MIT Licence - see [LICENSE](LICENSE) for details.
