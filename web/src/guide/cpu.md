The CPU Emulator runs Hack programs on an emulated Hack computer. Use it for project 4, and to run what your assembler produces in project 6.

A Hack program is a sequence of instructions in the Hack machine language. The emulator shows the parts of the Hack computer: the **ROM** (instruction memory), the **RAM** (data memory), the **D** (data) and **A** (address) registers, and the **PC** (program counter), plus the screen and keyboard.

**Screen.** 256 rows of 512 black or white pixels, redrawn continuously from the screen memory map, RAM addresses 16384 to 24575. Writing to these addresses turns pixels black or white.

**Keyboard.** Turn on the keyboard with its button. Each key you then press writes its character code to the keyboard memory map (RAM address 24576) and shows it in the keyboard display.

**Builtin assembler.** When you load an `.asm` file, the emulator translates each instruction into binary, turning symbols and labels into addresses. Use the ROM panel's format menu to see the code as symbols or as binary.

### Loading a program

- From the CPU Emulator: use the **Load file** icon to load an `.asm` or `.hack` file.
- From the Assembler: use **Load in CPU Emulator** in the Binary Code panel.

### Running a program

1. Load a program into the ROM.
2. If the program reads inputs, type test values into the RAM addresses it uses.
3. Run it with the step, run and reset controls above the screen.
4. If the program's folder has a test script, it appears in the test panel. Run the script with the controls in that panel.

The speed sliders set how fast the program and the script run.
