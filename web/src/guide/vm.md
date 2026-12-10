The VM Emulator runs programs written for the course's virtual machine, and runs compiled Jack programs.

A VM program is one or more `.vm` files, usually produced by compiling a high-level program.

- The **VM code** panel loads a VM program, or lets you type VM commands directly to see their effect on the VM and on the RAM.
- The **VM structures** panel shows the stack, the call stack and the memory segments (`local`, `argument`, and so on). Only the structures the loaded code uses are shown.
- The **RAM** panels show the Hack computer's RAM. Both show the same memory and scroll independently, so you can watch two parts at once.

### Loading VM code

When you load a folder, the emulator reads every `.vm` file in it (in no particular order) and joins them into one program: all the functions from all the files, one after another. Single files cannot be loaded: every VM or Jack program must be in a folder, even if it has only one file.

### Running VM code

- **By hand:** use the step, run and reset controls and the speed slider in the VM code panel.
- **With a test script:** load the script in the test panel and use its step, run and reset controls and speed slider.

### Screen and keyboard

Commands that draw show their effect on the emulated screen. If drawing is too fast or too slow, reset, change the speed, and run again.

If the code reads the keyboard, turn the keyboard on with its button so your key presses reach it.

### RAM panels

These show how the virtual machine is built on the Hack computer, which matters when you write your own VM translator in projects 7 and 8. For example, push a few constants and add them, then watch the stack pointer (`RAM[0]`) in the left panel and the stack itself (`RAM[256]` onward) in the right one.
