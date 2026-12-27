// Made by scripts/build-embed.mjs from src/ui/catalogue.ts (the website's parts panel). Don't edit.
export const SECTIONS = ["Boards and power","Instruments","Basics","Switches and displays","Sensors and motors","Logic chips","Memory and CPU"] as const;

export interface Tile {
  id: string;
  name: string;
  sub: string;
  section: (typeof SECTIONS)[number];
  keywords: string;
  send: { type: string; [key: string]: string };
}

export const CATALOGUE: Tile[] = [
  {
    "id": "bb",
    "name": "Full breadboard",
    "sub": "830 holes",
    "section": "Boards and power",
    "keywords": "bb830 full",
    "send": {
      "type": "board",
      "board": "bb830"
    }
  },
  {
    "id": "bb-bare",
    "name": "Full breadboard, no rails",
    "sub": "630 holes",
    "section": "Boards and power",
    "keywords": "bb830 630 bare core no rails",
    "send": {
      "type": "board",
      "board": "core-bb830"
    }
  },
  {
    "id": "half",
    "name": "Half breadboard",
    "sub": "400 holes",
    "section": "Boards and power",
    "keywords": "bb400",
    "send": {
      "type": "board",
      "board": "bb400"
    }
  },
  {
    "id": "mini",
    "name": "Mini breadboard",
    "sub": "170 holes",
    "section": "Boards and power",
    "keywords": "small",
    "send": {
      "type": "board",
      "board": "mini"
    }
  },
  {
    "id": "rail",
    "name": "Full power rail",
    "sub": "+ and −",
    "section": "Boards and power",
    "keywords": "bus strip",
    "send": {
      "type": "board",
      "board": "strip-bb830-top"
    }
  },
  {
    "id": "power",
    "name": "Power module",
    "sub": "5 V or 3.3 V",
    "section": "Boards and power",
    "keywords": "usb mb102",
    "send": {
      "type": "place",
      "part": "power"
    }
  },
  {
    "id": "supply",
    "name": "Bench supply",
    "sub": "0 to 30 V",
    "section": "Boards and power",
    "keywords": "power psu",
    "send": {
      "type": "carry",
      "what": "supply"
    }
  },
  {
    "id": "battery-9v",
    "name": "9 V battery",
    "sub": "PP3, on a clip",
    "section": "Boards and power",
    "keywords": "9v block 6lr61 power supply cell",
    "send": {
      "type": "place",
      "part": "battery-9v"
    }
  },
  {
    "id": "battery-2aa",
    "name": "2 AA batteries",
    "sub": "3 V, in a holder",
    "section": "Boards and power",
    "keywords": "cells alkaline mignon lr6 power supply",
    "send": {
      "type": "place",
      "part": "battery-2aa"
    }
  },
  {
    "id": "battery-4aa",
    "name": "4 AA batteries",
    "sub": "6 V, in a holder",
    "section": "Boards and power",
    "keywords": "cells alkaline mignon lr6 power supply",
    "send": {
      "type": "place",
      "part": "battery-4aa"
    }
  },
  {
    "id": "battery-coin",
    "name": "Coin cell",
    "sub": "3 V, CR2032",
    "section": "Boards and power",
    "keywords": "battery button cell lithium 2032 power supply",
    "send": {
      "type": "place",
      "part": "battery-coin"
    }
  },
  {
    "id": "probe",
    "name": "Probe",
    "sub": "Watch one hole",
    "section": "Instruments",
    "keywords": "logic analyser analyzer",
    "send": {
      "type": "probe"
    }
  },
  {
    "id": "meter",
    "name": "Multimeter",
    "sub": "Volts, ohms, amps",
    "section": "Instruments",
    "keywords": "voltmeter ammeter dmm continuity",
    "send": {
      "type": "carry",
      "what": "meter"
    }
  },
  {
    "id": "scope",
    "name": "Oscilloscope",
    "sub": "2 channels",
    "section": "Instruments",
    "keywords": "scope fft spectrum analyser analyzer frequency frequencies dso",
    "send": {
      "type": "carry",
      "what": "scope"
    }
  },
  {
    "id": "scope4",
    "name": "Four-channel oscilloscope",
    "sub": "4 channels",
    "section": "Instruments",
    "keywords": "scope fft spectrum analyser analyzer frequency frequencies dso 4-channel quad",
    "send": {
      "type": "carry",
      "what": "scope4"
    }
  },
  {
    "id": "generator",
    "name": "Signal generator",
    "sub": "Up to 1 MHz",
    "section": "Instruments",
    "keywords": "function waveform sine square triangle awg oscillator frequency clock",
    "send": {
      "type": "carry",
      "what": "generator"
    }
  },
  {
    "id": "resistor",
    "name": "Resistor",
    "sub": "Any value",
    "section": "Basics",
    "keywords": "ohm watt power cement",
    "send": {
      "type": "place",
      "part": "resistor"
    }
  },
  {
    "id": "led",
    "name": "LED",
    "sub": "3 or 5 mm",
    "section": "Basics",
    "keywords": "light diode red green blue yellow white",
    "send": {
      "type": "place",
      "part": "led-red"
    }
  },
  {
    "id": "cap-ceramic",
    "name": "Capacitor",
    "sub": "Ceramic",
    "section": "Basics",
    "keywords": "disc",
    "send": {
      "type": "place",
      "part": "cap-ceramic"
    }
  },
  {
    "id": "cap-electrolytic",
    "name": "Capacitor",
    "sub": "Electrolytic",
    "section": "Basics",
    "keywords": "polarised polarized",
    "send": {
      "type": "place",
      "part": "cap-electrolytic"
    }
  },
  {
    "id": "inductor",
    "name": "Inductor",
    "sub": "Any value",
    "section": "Basics",
    "keywords": "coil choke henry",
    "send": {
      "type": "place",
      "part": "inductor"
    }
  },
  {
    "id": "1N4148",
    "name": "Diode",
    "sub": "Signal, rectifier or Zener",
    "section": "Basics",
    "keywords": "1n4148 1n4007 1n4733a",
    "send": {
      "type": "place",
      "part": "1N4148"
    }
  },
  {
    "id": "2N3904",
    "name": "Transistor",
    "sub": "NPN",
    "section": "Basics",
    "keywords": "bjt 2n3904 2n2222 bc547 bc548 s8050 ss8050 8050",
    "send": {
      "type": "place",
      "part": "2N3904"
    }
  },
  {
    "id": "2N3906",
    "name": "Transistor",
    "sub": "PNP",
    "section": "Basics",
    "keywords": "bjt 2n3906 bc557 bc558",
    "send": {
      "type": "place",
      "part": "2N3906"
    }
  },
  {
    "id": "pot",
    "name": "Potentiometer",
    "sub": "Knob",
    "section": "Basics",
    "keywords": "variable resistor trimmer",
    "send": {
      "type": "place",
      "part": "pot"
    }
  },
  {
    "id": "resistor-network",
    "name": "Resistor network",
    "sub": "8 resistors",
    "section": "Basics",
    "keywords": "sip array bussed",
    "send": {
      "type": "place",
      "part": "resistor-network"
    }
  },
  {
    "id": "button",
    "name": "Push button",
    "sub": "Press to close",
    "section": "Switches and displays",
    "keywords": "tactile momentary",
    "send": {
      "type": "place",
      "part": "button"
    }
  },
  {
    "id": "slide-switch",
    "name": "Slide switch",
    "sub": "On or off",
    "section": "Switches and displays",
    "keywords": "toggle spdt",
    "send": {
      "type": "place",
      "part": "slide-switch"
    }
  },
  {
    "id": "push-switch",
    "name": "Push switch",
    "sub": "Push on, push off",
    "section": "Switches and displays",
    "keywords": "dpdt latching self-locking toggle",
    "send": {
      "type": "place",
      "part": "push-switch"
    }
  },
  {
    "id": "dip-switch-8",
    "name": "DIP switch",
    "sub": "4 or 8 switches",
    "section": "Switches and displays",
    "keywords": "",
    "send": {
      "type": "place",
      "part": "dip-switch-8"
    }
  },
  {
    "id": "7seg-cc",
    "name": "7-segment",
    "sub": "One digit",
    "section": "Switches and displays",
    "keywords": "seven segment display",
    "send": {
      "type": "place",
      "part": "7seg-cc"
    }
  },
  {
    "id": "bargraph",
    "name": "LED bar graph",
    "sub": "10 segments",
    "section": "Switches and displays",
    "keywords": "array",
    "send": {
      "type": "place",
      "part": "bargraph"
    }
  },
  {
    "id": "lcd-1602",
    "name": "LCD",
    "sub": "16 × 2 characters",
    "section": "Switches and displays",
    "keywords": "character display 1602 hd44780",
    "send": {
      "type": "place",
      "part": "lcd-1602"
    }
  },
  {
    "id": "tft-st7735",
    "name": "TFT screen",
    "sub": "1.8\" colour, 160 × 128",
    "section": "Switches and displays",
    "keywords": "st7735 spi colour color lcd",
    "send": {
      "type": "place",
      "part": "tft-st7735"
    }
  },
  {
    "id": "amp-max98357",
    "name": "I2S amplifier",
    "sub": "MAX98357A, with a speaker",
    "section": "Switches and displays",
    "keywords": "sound audio max98357 i2s loudspeaker buzzer music",
    "send": {
      "type": "place",
      "part": "amp-max98357"
    }
  },
  {
    "id": "IRLZ44N",
    "name": "MOSFET",
    "sub": "IRLZ44N, switches motors",
    "section": "Basics",
    "keywords": "n-channel transistor irlz44n irf520 power switch",
    "send": {
      "type": "place",
      "part": "IRLZ44N"
    }
  },
  {
    "id": "L7805",
    "name": "5 V regulator",
    "sub": "L7805, from 7 V or more",
    "section": "Basics",
    "keywords": "l7805 7805 voltage supply linear",
    "send": {
      "type": "place",
      "part": "L7805"
    }
  },
  {
    "id": "LD1117V33",
    "name": "3.3 V regulator",
    "sub": "LD1117, from 5 V",
    "section": "Basics",
    "keywords": "ld1117 ams1117 voltage supply linear",
    "send": {
      "type": "place",
      "part": "LD1117V33"
    }
  },
  {
    "id": "lcd-1602-i2c",
    "name": "I2C LCD",
    "sub": "16 × 2, on 4 wires",
    "section": "Switches and displays",
    "keywords": "character display 1602 pcf8574 hd44780 backpack liquidcrystal",
    "send": {
      "type": "place",
      "part": "lcd-1602-i2c"
    }
  },
  {
    "id": "oled-ssd1306",
    "name": "OLED screen",
    "sub": "128 × 64 dots, I2C",
    "section": "Switches and displays",
    "keywords": "ssd1306 i2c 0.96 display",
    "send": {
      "type": "place",
      "part": "oled-ssd1306"
    }
  },
  {
    "id": "pixels-ws2812-8",
    "name": "LED stick",
    "sub": "8 LEDs of any colour",
    "section": "Switches and displays",
    "keywords": "ws2812b sk6812 neopixel pixels addressable rgb strip colour color fastled",
    "send": {
      "type": "place",
      "part": "pixels-ws2812-8"
    }
  },
  {
    "id": "pixels-ws2812-16",
    "name": "LED ring",
    "sub": "16 LEDs of any colour",
    "section": "Switches and displays",
    "keywords": "ws2812b sk6812 neopixel pixels addressable rgb circle colour color fastled",
    "send": {
      "type": "place",
      "part": "pixels-ws2812-16"
    }
  },
  {
    "id": "pixels-ws2812-64",
    "name": "LED panel",
    "sub": "64 LEDs of any colour",
    "section": "Switches and displays",
    "keywords": "ws2812b sk6812 neopixel pixels addressable rgb matrix 8x8 square grid colour color fastled",
    "send": {
      "type": "place",
      "part": "pixels-ws2812-64"
    }
  },
  {
    "id": "pixels-ws2812-30",
    "name": "LED strip",
    "sub": "30 LEDs of any colour",
    "section": "Switches and displays",
    "keywords": "ws2812b sk6812 neopixel pixels addressable rgb tape colour color fastled",
    "send": {
      "type": "place",
      "part": "pixels-ws2812-30"
    }
  },
  {
    "id": "digits-4-cc",
    "name": "4-digit display",
    "sub": "Common cathode, −",
    "section": "Switches and displays",
    "keywords": "four digits 7-segment seven segment numbers clock counter multiplexed 5461as",
    "send": {
      "type": "place",
      "part": "digits-4-cc"
    }
  },
  {
    "id": "digits-4-ca",
    "name": "4-digit display",
    "sub": "Common anode, +",
    "section": "Switches and displays",
    "keywords": "four digits 7-segment seven segment numbers clock counter multiplexed 5461bs",
    "send": {
      "type": "place",
      "part": "digits-4-ca"
    }
  },
  {
    "id": "matrix-max7219",
    "name": "LED matrix",
    "sub": "8 × 8 dots, MAX7219",
    "section": "Switches and displays",
    "keywords": "max7219 dot matrix display 8x8 1088as 7219 spi scrolling text ledcontrol",
    "send": {
      "type": "place",
      "part": "matrix-max7219"
    }
  },
  {
    "id": "tm1637",
    "name": "Clock display",
    "sub": "4 digits, TM1637",
    "section": "Switches and displays",
    "keywords": "tm1637 7-segment seven segment 7 numbers time counter 3642",
    "send": {
      "type": "place",
      "part": "tm1637"
    }
  },
  {
    "id": "keypad-4x4",
    "name": "Keypad",
    "sub": "16 keys, 4 × 4",
    "section": "Switches and displays",
    "keywords": "4x4 keyboard matrix membrane number pad buttons pin code",
    "send": {
      "type": "place",
      "part": "keypad-4x4"
    }
  },
  {
    "id": "encoder-ky040",
    "name": "Rotary encoder",
    "sub": "KY-040, a knob with clicks",
    "section": "Switches and displays",
    "keywords": "ky040 ky-040 ec11 knob dial endless turn volume menu quadrature",
    "send": {
      "type": "place",
      "part": "encoder-ky040"
    }
  },
  {
    "id": "joystick-ky023",
    "name": "Joystick",
    "sub": "Two axes and a switch",
    "section": "Switches and displays",
    "keywords": "ky-023 ps2 thumb stick analog game controller",
    "send": {
      "type": "place",
      "part": "joystick-ky023"
    }
  },
  {
    "id": "rgb-led",
    "name": "RGB LED",
    "sub": "Common cathode, −",
    "section": "Switches and displays",
    "keywords": "colour color tricolour multicolour",
    "send": {
      "type": "place",
      "part": "rgb-led"
    }
  },
  {
    "id": "rgb-led-ca",
    "name": "RGB LED",
    "sub": "Common anode, +",
    "section": "Switches and displays",
    "keywords": "colour color tricolour multicolour",
    "send": {
      "type": "place",
      "part": "rgb-led-ca"
    }
  },
  {
    "id": "sensor-mpu6050",
    "name": "Tilt sensor",
    "sub": "MPU-6050, gyro too",
    "section": "Sensors and motors",
    "keywords": "mpu6050 gy-521 accelerometer gyroscope imu motion angle i2c",
    "send": {
      "type": "place",
      "part": "sensor-mpu6050"
    }
  },
  {
    "id": "sensor-bme280",
    "name": "Weather sensor",
    "sub": "BME280, reads the air",
    "section": "Sensors and motors",
    "keywords": "bme280 bmp280 temperature humidity pressure barometer altitude thermometer i2c",
    "send": {
      "type": "place",
      "part": "sensor-bme280"
    }
  },
  {
    "id": "sensor-ds3231",
    "name": "Real-time clock",
    "sub": "DS3231, keeps the time",
    "section": "Sensors and motors",
    "keywords": "ds3231 rtc date alarm zs-042 ds1307 i2c",
    "send": {
      "type": "place",
      "part": "sensor-ds3231"
    }
  },
  {
    "id": "sensor-hcsr04",
    "name": "Distance sensor",
    "sub": "HC-SR04, ultrasonic",
    "section": "Sensors and motors",
    "keywords": "hcsr04 hc-sr04 ultrasound sonar range proximity ping echo",
    "send": {
      "type": "place",
      "part": "sensor-hcsr04"
    }
  },
  {
    "id": "sensor-dht22",
    "name": "Humidity sensor",
    "sub": "DHT22, temperature too",
    "section": "Sensors and motors",
    "keywords": "dht22 am2302 dht21 am2301 thermometer weather damp",
    "send": {
      "type": "place",
      "part": "sensor-dht22"
    }
  },
  {
    "id": "sensor-dht11",
    "name": "DHT11 sensor",
    "sub": "Humidity and temperature",
    "section": "Sensors and motors",
    "keywords": "dht11 ky-015 thermometer weather damp",
    "send": {
      "type": "place",
      "part": "sensor-dht11"
    }
  },
  {
    "id": "sensor-ds18b20",
    "name": "Thermometer",
    "sub": "DS18B20, on one wire",
    "section": "Sensors and motors",
    "keywords": "ds18b20 18b20 dallas onewire 1-wire temperature sensor probe",
    "send": {
      "type": "place",
      "part": "sensor-ds18b20"
    }
  },
  {
    "id": "sensor-tmp36",
    "name": "Temperature sensor",
    "sub": "TMP36, gives volts",
    "section": "Sensors and motors",
    "keywords": "tmp36 tmp35 analog analogue thermometer",
    "send": {
      "type": "place",
      "part": "sensor-tmp36"
    }
  },
  {
    "id": "sensor-lm35",
    "name": "Temperature sensor",
    "sub": "LM35, gives volts",
    "section": "Sensors and motors",
    "keywords": "lm35 lm35dz analog analogue thermometer",
    "send": {
      "type": "place",
      "part": "sensor-lm35"
    }
  },
  {
    "id": "sensor-thermistor",
    "name": "Thermistor",
    "sub": "10 kΩ, for temperature",
    "section": "Sensors and motors",
    "keywords": "ntc mf52 thermometer heat analog",
    "send": {
      "type": "place",
      "part": "sensor-thermistor"
    }
  },
  {
    "id": "sensor-light",
    "name": "Light sensor",
    "sub": "Photoresistor, GL5528",
    "section": "Sensors and motors",
    "keywords": "ldr photocell gl5528 light-dependent brightness dark analog",
    "send": {
      "type": "place",
      "part": "sensor-light"
    }
  },
  {
    "id": "sensor-ir",
    "name": "Remote control",
    "sub": "Infrared, and its receiver",
    "section": "Sensors and motors",
    "keywords": "ir infrared receiver vs1838b hx1838 tsop38238 tsop4838 nec irremote ky-022 tv",
    "send": {
      "type": "place",
      "part": "sensor-ir"
    }
  },
  {
    "id": "rfid-rc522",
    "name": "RFID reader",
    "sub": "RC522, with a card and fob",
    "section": "Sensors and motors",
    "keywords": "mfrc522 rfid-rc522 nfc mifare classic 1k tag key card fob contactless 13.56 mhz iso 14443 access lock door",
    "send": {
      "type": "place",
      "part": "rfid-rc522"
    }
  },
  {
    "id": "sensor-pir",
    "name": "Motion sensor",
    "sub": "HC-SR501, sees people",
    "section": "Sensors and motors",
    "keywords": "pir hcsr501 hc-sr501 infrared movement presence alarm person detector",
    "send": {
      "type": "place",
      "part": "sensor-pir"
    }
  },
  {
    "id": "sensor-sound",
    "name": "Sound sensor",
    "sub": "KY-038, hears a clap",
    "section": "Sensors and motors",
    "keywords": "ky038 ky-037 ky037 microphone mic electret clap noise loud lm393 analog analogue",
    "send": {
      "type": "place",
      "part": "sensor-sound"
    }
  },
  {
    "id": "sensor-water",
    "name": "Water level sensor",
    "sub": "Gives volts, up to 40 mm",
    "section": "Sensors and motors",
    "keywords": "hw-038 rain leak depth liquid analog analogue",
    "send": {
      "type": "place",
      "part": "sensor-water"
    }
  },
  {
    "id": "sensor-soil",
    "name": "Soil sensor",
    "sub": "Moisture, gives volts",
    "section": "Sensors and motors",
    "keywords": "capacitive hw-390 sen0193 plant ground water humidity analog analogue",
    "send": {
      "type": "place",
      "part": "sensor-soil"
    }
  },
  {
    "id": "tilt-switch",
    "name": "Tilt switch",
    "sub": "SW-520D, opens past 45°",
    "section": "Sensors and motors",
    "keywords": "sw520d sw-520d ball angle lean knock sensor",
    "send": {
      "type": "place",
      "part": "tilt-switch"
    }
  },
  {
    "id": "servo-sg90",
    "name": "Servo",
    "sub": "SG90, turns to an angle",
    "section": "Sensors and motors",
    "keywords": "micro servo sg90 motor arm 9g",
    "send": {
      "type": "place",
      "part": "servo-sg90"
    }
  },
  {
    "id": "motor-dc",
    "name": "DC motor",
    "sub": "4.5 to 9 V, with a fan",
    "section": "Sensors and motors",
    "keywords": "hobby toy 130 brushed spin",
    "send": {
      "type": "place",
      "part": "motor-dc"
    }
  },
  {
    "id": "stepper-28byj48",
    "name": "Stepper motor",
    "sub": "28BYJ-48 and its driver",
    "section": "Sensors and motors",
    "keywords": "28byj-48 uln2003 step geared turn",
    "send": {
      "type": "place",
      "part": "stepper-28byj48"
    }
  },
  {
    "id": "relay-5v",
    "name": "Relay",
    "sub": "5 V coil, 2 contacts",
    "section": "Sensors and motors",
    "keywords": "g5v-2 dpdt coil contact switch click mains",
    "send": {
      "type": "place",
      "part": "relay-5v"
    }
  },
  {
    "id": "buzzer-active",
    "name": "Active buzzer",
    "sub": "Beeps by itself",
    "section": "Sensors and motors",
    "keywords": "alarm beeper tone",
    "send": {
      "type": "place",
      "part": "buzzer-active"
    }
  },
  {
    "id": "buzzer-passive",
    "name": "Passive buzzer",
    "sub": "Plays tones from a pin",
    "section": "Sensors and motors",
    "keywords": "tune melody tone beeper music",
    "send": {
      "type": "place",
      "part": "buzzer-passive"
    }
  },
  {
    "id": "speaker-8ohm",
    "name": "Speaker",
    "sub": "8 Ω, on two wires",
    "section": "Sensors and motors",
    "keywords": "loudspeaker audio music sound 0.25w",
    "send": {
      "type": "place",
      "part": "speaker-8ohm"
    }
  },
  {
    "id": "74LS00",
    "name": "74LS00",
    "sub": "4 NAND gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input NAND",
    "send": {
      "type": "place",
      "part": "74LS00"
    }
  },
  {
    "id": "74LS02",
    "name": "74LS02",
    "sub": "4 NOR gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input NOR",
    "send": {
      "type": "place",
      "part": "74LS02"
    }
  },
  {
    "id": "74LS04",
    "name": "74LS04",
    "sub": "6 inverters",
    "section": "Logic chips",
    "keywords": "Hex inverter",
    "send": {
      "type": "place",
      "part": "74LS04"
    }
  },
  {
    "id": "74LS14",
    "name": "74LS14",
    "sub": "6 Schmitt inverters",
    "section": "Logic chips",
    "keywords": "Hex Schmitt-trigger inverter",
    "send": {
      "type": "place",
      "part": "74LS14"
    }
  },
  {
    "id": "74LS08",
    "name": "74LS08",
    "sub": "4 AND gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input AND",
    "send": {
      "type": "place",
      "part": "74LS08"
    }
  },
  {
    "id": "74LS10",
    "name": "74LS10",
    "sub": "3 NAND gates, 3 inputs",
    "section": "Logic chips",
    "keywords": "Triple 3-input NAND",
    "send": {
      "type": "place",
      "part": "74LS10"
    }
  },
  {
    "id": "74LS11",
    "name": "74LS11",
    "sub": "3 AND gates, 3 inputs",
    "section": "Logic chips",
    "keywords": "Triple 3-input AND",
    "send": {
      "type": "place",
      "part": "74LS11"
    }
  },
  {
    "id": "74LS27",
    "name": "74LS27",
    "sub": "3 NOR gates, 3 inputs",
    "section": "Logic chips",
    "keywords": "Triple 3-input NOR",
    "send": {
      "type": "place",
      "part": "74LS27"
    }
  },
  {
    "id": "74LS32",
    "name": "74LS32",
    "sub": "4 OR gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input OR",
    "send": {
      "type": "place",
      "part": "74LS32"
    }
  },
  {
    "id": "74LS86",
    "name": "74LS86",
    "sub": "4 XOR gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input XOR",
    "send": {
      "type": "place",
      "part": "74LS86"
    }
  },
  {
    "id": "74LS74",
    "name": "74LS74",
    "sub": "2 flip-flops",
    "section": "Logic chips",
    "keywords": "Dual D flip-flop",
    "send": {
      "type": "place",
      "part": "74LS74"
    }
  },
  {
    "id": "74LS76",
    "name": "74LS76",
    "sub": "2 JK flip-flops",
    "section": "Logic chips",
    "keywords": "Dual JK flip-flop",
    "send": {
      "type": "place",
      "part": "74LS76"
    }
  },
  {
    "id": "74LS107",
    "name": "74LS107",
    "sub": "2 JK flip-flops",
    "section": "Logic chips",
    "keywords": "Dual JK flip-flop",
    "send": {
      "type": "place",
      "part": "74LS107"
    }
  },
  {
    "id": "74LS138",
    "name": "74LS138",
    "sub": "3-to-8 decoder",
    "section": "Logic chips",
    "keywords": "3-to-8 decoder",
    "send": {
      "type": "place",
      "part": "74LS138"
    }
  },
  {
    "id": "74LS139",
    "name": "74LS139",
    "sub": "2 2-to-4 decoders",
    "section": "Logic chips",
    "keywords": "Dual 2-to-4 decoder",
    "send": {
      "type": "place",
      "part": "74LS139"
    }
  },
  {
    "id": "74LS47",
    "name": "74LS47",
    "sub": "7-segment decoder",
    "section": "Logic chips",
    "keywords": "BCD to 7-segment decoder",
    "send": {
      "type": "place",
      "part": "74LS47"
    }
  },
  {
    "id": "74LS125",
    "name": "74LS125",
    "sub": "4 tri-state buffers",
    "section": "Logic chips",
    "keywords": "Quad tri-state buffer",
    "send": {
      "type": "place",
      "part": "74LS125"
    }
  },
  {
    "id": "74LS157",
    "name": "74LS157",
    "sub": "4 2-to-1 switches",
    "section": "Logic chips",
    "keywords": "Quad 2-to-1 mux",
    "send": {
      "type": "place",
      "part": "74LS157"
    }
  },
  {
    "id": "74HC153",
    "name": "74HC153",
    "sub": "2 4-to-1 switches",
    "section": "Logic chips",
    "keywords": "Dual 4-to-1 mux",
    "send": {
      "type": "place",
      "part": "74HC153"
    }
  },
  {
    "id": "74LS161",
    "name": "74LS161",
    "sub": "4-bit counter",
    "section": "Logic chips",
    "keywords": "4-bit counter",
    "send": {
      "type": "place",
      "part": "74LS161"
    }
  },
  {
    "id": "74LS193",
    "name": "74LS193",
    "sub": "Up and down counter",
    "section": "Logic chips",
    "keywords": "4-bit up/down counter",
    "send": {
      "type": "place",
      "part": "74LS193"
    }
  },
  {
    "id": "74LS173",
    "name": "74LS173",
    "sub": "4-bit register",
    "section": "Logic chips",
    "keywords": "4-bit register",
    "send": {
      "type": "place",
      "part": "74LS173"
    }
  },
  {
    "id": "74LS245",
    "name": "74LS245",
    "sub": "Bus buffer",
    "section": "Logic chips",
    "keywords": "Octal bus transceiver",
    "send": {
      "type": "place",
      "part": "74LS245"
    }
  },
  {
    "id": "74LS273",
    "name": "74LS273",
    "sub": "8-bit register",
    "section": "Logic chips",
    "keywords": "Octal D flip-flop",
    "send": {
      "type": "place",
      "part": "74LS273"
    }
  },
  {
    "id": "74LS283",
    "name": "74LS283",
    "sub": "4-bit adder",
    "section": "Logic chips",
    "keywords": "4-bit adder",
    "send": {
      "type": "place",
      "part": "74LS283"
    }
  },
  {
    "id": "74HC595",
    "name": "74HC595",
    "sub": "Shift register",
    "section": "Logic chips",
    "keywords": "8-bit shift register",
    "send": {
      "type": "place",
      "part": "74HC595"
    }
  },
  {
    "id": "74HC165",
    "name": "74HC165",
    "sub": "Parallel to serial",
    "section": "Logic chips",
    "keywords": "8-bit parallel-load shift register",
    "send": {
      "type": "place",
      "part": "74HC165"
    }
  },
  {
    "id": "NE555",
    "name": "NE555",
    "sub": "Timer",
    "section": "Logic chips",
    "keywords": "Timer",
    "send": {
      "type": "place",
      "part": "NE555"
    }
  },
  {
    "id": "LM358",
    "name": "LM358",
    "sub": "2 op-amps",
    "section": "Logic chips",
    "keywords": "Dual op-amp",
    "send": {
      "type": "place",
      "part": "LM358"
    }
  },
  {
    "id": "MCP6002",
    "name": "MCP6002",
    "sub": "2 op-amps, 1.8 to 6 V",
    "section": "Logic chips",
    "keywords": "Dual op-amp, rail to rail",
    "send": {
      "type": "place",
      "part": "MCP6002"
    }
  },
  {
    "id": "TL072",
    "name": "TL072",
    "sub": "2 op-amps, for sound",
    "section": "Logic chips",
    "keywords": "Dual op-amp, JFET inputs",
    "send": {
      "type": "place",
      "part": "TL072"
    }
  },
  {
    "id": "LM741",
    "name": "LM741",
    "sub": "Op-amp",
    "section": "Logic chips",
    "keywords": "Op-amp",
    "send": {
      "type": "place",
      "part": "LM741"
    }
  },
  {
    "id": "LM393",
    "name": "LM393",
    "sub": "2 comparators",
    "section": "Logic chips",
    "keywords": "Dual comparator",
    "send": {
      "type": "place",
      "part": "LM393"
    }
  },
  {
    "id": "LM386",
    "name": "LM386",
    "sub": "Speaker amplifier",
    "section": "Logic chips",
    "keywords": "Speaker amplifier",
    "send": {
      "type": "place",
      "part": "LM386"
    }
  },
  {
    "id": "L293D",
    "name": "L293D",
    "sub": "Motor driver, 2 motors",
    "section": "Logic chips",
    "keywords": "Motor driver, 2 motors both ways",
    "send": {
      "type": "place",
      "part": "L293D"
    }
  },
  {
    "id": "ULN2003A",
    "name": "ULN2003A",
    "sub": "7 power switches",
    "section": "Logic chips",
    "keywords": "7 Darlington drivers",
    "send": {
      "type": "place",
      "part": "ULN2003A"
    }
  },
  {
    "id": "CD4017",
    "name": "CD4017",
    "sub": "Counter, 10 outputs",
    "section": "Logic chips",
    "keywords": "Decade counter, 10 outputs",
    "send": {
      "type": "place",
      "part": "CD4017"
    }
  },
  {
    "id": "CD4026",
    "name": "CD4026",
    "sub": "Counter for a digit",
    "section": "Logic chips",
    "keywords": "Decade counter, 7-segment outputs",
    "send": {
      "type": "place",
      "part": "CD4026"
    }
  },
  {
    "id": "CD4511",
    "name": "CD4511",
    "sub": "7-segment decoder",
    "section": "Logic chips",
    "keywords": "BCD to 7-segment, with a latch",
    "send": {
      "type": "place",
      "part": "CD4511"
    }
  },
  {
    "id": "CD40106",
    "name": "CD40106",
    "sub": "6 Schmitt inverters",
    "section": "Logic chips",
    "keywords": "Hex Schmitt-trigger inverter",
    "send": {
      "type": "place",
      "part": "CD40106"
    }
  },
  {
    "id": "W65C02S",
    "name": "W65C02S",
    "sub": "6502 processor",
    "section": "Memory and CPU",
    "keywords": "8-bit microprocessor",
    "send": {
      "type": "place",
      "part": "W65C02S"
    }
  },
  {
    "id": "AT28C256",
    "name": "AT28C256",
    "sub": "32K EEPROM",
    "section": "Memory and CPU",
    "keywords": "32K × 8 EEPROM",
    "send": {
      "type": "place",
      "part": "AT28C256"
    }
  },
  {
    "id": "62256",
    "name": "62256",
    "sub": "32K RAM",
    "section": "Memory and CPU",
    "keywords": "32K × 8 static RAM",
    "send": {
      "type": "place",
      "part": "62256"
    }
  },
  {
    "id": "W65C22",
    "name": "W65C22",
    "sub": "16 pins and 2 timers",
    "section": "Memory and CPU",
    "keywords": "Two 8-bit ports and two timers",
    "send": {
      "type": "place",
      "part": "W65C22"
    }
  },
  {
    "id": "W65C51",
    "name": "W65C51",
    "sub": "Serial port",
    "section": "Memory and CPU",
    "keywords": "Serial port",
    "send": {
      "type": "place",
      "part": "W65C51"
    }
  },
  {
    "id": "28C16",
    "name": "28C16",
    "sub": "2K EEPROM",
    "section": "Memory and CPU",
    "keywords": "2K × 8 EEPROM",
    "send": {
      "type": "place",
      "part": "28C16"
    }
  },
  {
    "id": "74LS189",
    "name": "74LS189",
    "sub": "64-bit RAM",
    "section": "Memory and CPU",
    "keywords": "64-bit RAM (16 × 4)",
    "send": {
      "type": "place",
      "part": "74LS189"
    }
  },
  {
    "id": "usb-serial",
    "name": "USB serial adapter",
    "sub": "A terminal to type into",
    "section": "Memory and CPU",
    "keywords": "uart ttl ftdi ft232 ft232rl cp2102 ch340 rs232 max232 keyboard basic",
    "send": {
      "type": "place",
      "part": "usb-serial"
    }
  },
  {
    "id": "oscillator",
    "name": "Crystal oscillator",
    "sub": "1 to 16 MHz clock",
    "section": "Memory and CPU",
    "keywords": "clock can mhz square wave xo",
    "send": {
      "type": "place",
      "part": "oscillator"
    }
  },
  {
    "id": "crystal",
    "name": "Crystal",
    "sub": "Sets a chip’s speed",
    "section": "Memory and CPU",
    "keywords": "quartz xtal 1.8432 mhz hc-49 hc49",
    "send": {
      "type": "place",
      "part": "crystal"
    }
  },
  {
    "id": "uno",
    "name": "Arduino Uno",
    "sub": "Runs sketches",
    "section": "Memory and CPU",
    "keywords": "atmega328 arduino r3",
    "send": {
      "type": "place",
      "part": "uno"
    }
  },
  {
    "id": "nano",
    "name": "Arduino Nano",
    "sub": "Runs sketches",
    "section": "Memory and CPU",
    "keywords": "atmega328 arduino",
    "send": {
      "type": "place",
      "part": "nano"
    }
  },
  {
    "id": "pico",
    "name": "Raspberry Pi Pico",
    "sub": "RP2040",
    "section": "Memory and CPU",
    "keywords": "rp2040 raspberry uf2 doom",
    "send": {
      "type": "place",
      "part": "pico"
    }
  },
  {
    "id": "esp32",
    "name": "ESP32",
    "sub": "With WiFi",
    "section": "Memory and CPU",
    "keywords": "nodemcu wroom espressif wifi web server iot devkit",
    "send": {
      "type": "place",
      "part": "esp32"
    }
  }
];
