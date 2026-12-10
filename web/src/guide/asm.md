The Assembler translates programs written in the symbolic Hack machine language into binary Hack code. It is for:

- writing and editing assembly programs,
- translating symbolic code into binary,
- watching the assembly process step by step, and
- comparing two binary files, to check another assembler (yours, in project 6).

### Loading, writing and saving

Click the **Load file** icon in the Source panel. Changes you make in the editor are saved automatically in your browser. You can also type or paste a program straight into the editor.

To save a copy on your computer, click **Download**. The file is saved as `source.asm` in your Downloads folder; rename or move it as you like.

### Translating

Click **Translate**. The speed slider sets how fast it goes. The symbol table is built as you watch:

- **First pass:** sets up the symbol table and adds the labels. No code is generated.
- **Second pass:** adds the variables and generates the code.

To run the result, click **Load in CPU Emulator** in the Binary Code panel.

### Comparing

To check your own assembler, translate the same program with yours and with this one. Paste your assembler's output into the **Compare Code** panel and click **Compare**.
