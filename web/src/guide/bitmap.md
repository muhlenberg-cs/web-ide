The Bitmap Editor lets you draw an image pixel by pixel, then generates Hack or Jack code that draws it. It is useful for games and other programs with graphics and animation.

In Hack assembly, an image is drawn by writing 16-bit values to the screen memory, which is slow and easy to get wrong by hand. In Jack, the OS functions `drawPixel`, `drawLine`, `drawRectangle` and `drawCircle` are fine for simple shapes. For detailed images that must draw quickly, it is better to write the image data straight into the screen memory, and this editor generates that data for you.

### Creating an image

Click squares on the grid to turn pixels on and off, or start from a picture with **Import Image**. The code updates as you draw, in the **Generated Jack Code** and **Generated Hack Assembly** panels.

### Using the generated code

**Hack.** Paste the generated code into your program. To draw the image, jump to the `draw` label and return to where you came from. Rename the label if you need to.

**Jack.** Paste the generated `draw` function into your program and call it to draw the image. Rename it if you need to, or copy its body into one of your own functions or methods.
