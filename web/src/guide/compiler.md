The Jack Compiler compiles Jack programs into VM code.

A Jack program is one or more `.jack` files kept in one folder, and the folder's name is the program's name. Even a one-file program, such as `Average.jack`, must be in its own folder; here a sensible name would be `Average`.

The editor panel opens a program folder, where you can edit, compile and run its files, and create new `.jack` files in it.

### Loading a program

When you open a folder, the compiler opens every `.jack` file in it (in no particular order), each in its own tab.

### Editing

Select a file's tab and edit it. Changes are saved automatically. See **Files and storage** for where they are kept.

### Compiling

All open Jack files are compiled together. If there is a syntax error, the compiler does its best to find and report it.

### Running

After a successful compile, click **Run**. The compiled VM code from all the files is loaded into the VM Emulator, which takes over and runs it.

### Creating a program

Create the program folder on your computer first, outside the IDE. Then open the folder here and create or edit `.jack` files.
