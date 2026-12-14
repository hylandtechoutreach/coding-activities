# Group Activity: 3D Gallery Walk
In this activity, come together as a team to build and present a three-dimensional gallery walk with all your best pictures!

## Part One: Image Consolidation
Before doing anything else, it will be important to get together and decide which images belong in your team's gallery. To start, each person should select **one (1)** image to add.

By the end of this part, the team should have a list of images to add to their gallery.

## Part Two: Gallery Setup
The team will be assigned one computer to use, and one driver to navigate the computer. The important part is that _only the driver is allowed to use the keyboard and mouse_. The driver should narrate what they do, and other team members should assist the driver. The driver assignment should switch multiple times throughout the activity.

On the assigned computer, open and fork the [Gallery Walk 3D Starter Project](https://hytop.onrender.com/e/gallery-walk-3d).

>_**IMPORTANT:** this project should only be forked **once** per team!_

There is quite a bit of code, but fret not. The important part (starting around line `9`) is the space for `<img>` elements! So far, there is one image:

```html
<img src="https://picsum.photos/500" id="rand">
```

The `<img src="">` part is similar to a normal image element, but there is also an `id` attribute - this must be unique for each image. Speaking of that...

## Part Three: Image Code
Now it's time to start placing the selected images into the gallery. The code for the images should look something like this:

```html
<img src="https://hylandtechclub.com/dog.png" id="dog">
<img src="https://hylandtechclub.com/everything.jpg" id="important">
```

Ensure that each `id` attribute is unique, the `img` and `src` are always spelled correctly, the `"` and `"` and `>` are all properly placed, and the URLs work.

### Images Beyond
Once each team member has selected at least one image for the gallery, feel free to continue adding additional images as a group. The more images, the better - as long as they are appropriate AND work well as a whole!

## Part Four: Gallery Customization
After filling the gallery with pictures, it's time to customize the gallery itself. Open the **script.js** file to see the code that builds the gallery.

Several things in the gallery are controlled with JavaScript variables. The values of these variables can change to change the world. Here is a list of the variables and their possible values:

- `wallColor`: a color (between `"` and `"`) to change the walls
- `hallWidth`: a number (no `""`) to change how wide the hall is
- `hallWidth`: a number (no `""`) to change how tall the hall is
- `pictureFrameColor`: a color (between `"` and `"`) to change the border around each picture
- `rugColor`: a color (between `"` and `"`) to change the rug
- `rugWidth` and `rugHeight`: numbers that change the size of the rug
- `spotlightIntensity`: a number that makes the light shine on the pictures brighter or dimmer
- `visionLightColor`: the color of the "flashlight" behind the camera
- `visionLightIntensity`: the brightness of the "flashlight" behind the camera
- `walkSpeed`: a number that changes how fast the camera moves
- `gallerySpacing`: a number that changes the amount of space between pictures

Feel free to change any of these to make the gallery better fit the vibe of your team's pictures!

## Part Five: Presentation
Finally, once the gallery is complete, each team will be asked to present. Each member of the team should act as a tour guide through the gallery, and comment about each image.
