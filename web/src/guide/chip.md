The Hardware Simulator builds and tests every chip in projects 1, 2, 3 and 5.

Each chip lives in its own `ChipName.hdl` file. When you edit a file here, the latest version is saved automatically in your browser. See **Files and storage** for where your files are kept.

The simulator has three panels: the **HDL editor**, the **chip panel** and the **test panel**.

### HDL editor

Pick a chip with the project and chip menus. Three things happen: its `.hdl` file opens in the editor, its pins appear in the chip panel, and its test script appears in the test panel. Every change you make to the HDL is saved as you type.

**Builtin chips.** Every chip in projects 1, 2, 3 and 5 also has a builtin version: the same interface, with an implementation inside the simulator. Turn on **Builtin** to try a chip's behaviour before you write it, using the pins or the test script.

The arrow icon at the top right opens your chip in the schematic viewer, in a new browser tab.

### Chip panel

Switch between **Pins** and **Schematic** at the top of the panel.

#### Pins

Shows the chip's input, output and internal pins with their current values. Values are computed when you click **Eval**, or when the test script runs an `eval` command. Pins wider than one bit can be shown in decimal or binary.

To try a chip by hand, change one or more input pins and click **Eval**.

**Sequential chips.** A chip is sequential if it uses a DFF, directly or through one of its parts. Sequential chips respond to the clock. One clock cycle is a *tick* followed by a *tock*. The **Clock** and **Reset** buttons work for sequential chips only: **Clock** advances one tick or one tock, and **Reset** sets the clock back to 0.

**Visualizations.** The builtin versions of some chips draw what they are doing, for example the ALU's current operation or the contents of a RAM. They appear below the pins and can be closed.

#### Schematic (CSI 240 edition)

Draws your chip as a circuit, made from the parts in your HDL. The drawing follows the editor as you type, and it uses the same pins and clock as the rest of the simulator:

- Click an input in the drawing to change it. Bus inputs open a box where you type a number or flip single bits.
- Orange wires carry 1 and grey wires carry 0. Thick wires are buses, labelled with their value. Hover over a wire or part to see its name and value.
- **Tick**, **Tock** and **Step** move the simulator's clock. While a test script runs, the drawing follows it.
- Click a part to highlight its line in the editor. Your own chips have a double outline: double-click one to open its file.

The builtin version has no parts, so turn off **Builtin** to see a drawing. The drawing needs an internet connection.

### Test panel

Shows the test script for the loaded chip. The highlighted line is the *current command*: the one that runs next.

- **Step** runs the current command.
- **Run** runs the rest of the script from the current command.
- **Reset** makes the first command current again.

The **Compare File** and **Output File** tabs show the expected and actual output. If the test fails, the **Diff Table** shows the rows where they differ.

You can edit the test script, but start with the supplied one. Changes to the test script are not saved.
