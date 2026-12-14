# Code-Along: Image Gallery
In this activity, curate a collection of images for your own website gallery!

## Part One: Setup
Development will take place in [HyTOP](https://hylandtechoutreach.github.io/coding-activities/GeneralTips#hytop).

1. Click the link to go the starter project: [https://hytop.onrender.com/e/image-gallery](https://hytop.onrender.com/e/image-gallery)
2. In HyTOP, click the "fork" button in the upper left to create your own editable copy of the project

That's all the setup required - now you're ready to start coding!

## Part Two: Basic HTML Updates
The first code to change is the most basic - the text that appears on the site. Currently, there is some HTML around line `7` in the **index.html** file that looks like this:

```html
<h1>MY GALLERY</h1>
<p>images of artworks or anything at all</p>
```

Change the words to be whatever you'd like for _your_ gallery! For example, if your name were Guillermo and you wanted to collect pictures of old advertisements, your code might look like this:

```html
<h1>GUILLERMO'S GALLERY</h1>
<p>images of old ads only</h1>
```

Note that only the normal words should change - the `<h1>`, `</h1>`, `<p>` and `</p>` should all remain the same!

## Part Three: CSS Updates
Next, it's time to customize some styles. Open the **style.css** file by clicking in the File Selector on the left. Starting around line `3`, the code should look something like this:

```css
:root {
  --background-color: dimgray;
  --text-color: white;
  --box-background: gray;
  --box-border: silver;
  --font: "Consolas";
  --border-width: 2px;
  --click-scale: 1.5;
}
```

### Color Changes
Change the names of those colors to fit the vibe of your gallery! For example, Guillermo might want strong, bold primary colors:

```css
:root {
  --background-color: yellow;
  --text-color: blue;
  --box-background: white;
  --box-border: red;
}
```

### Font Change
The current font is set to `"Consolas"`, which might be a little boring. Luckily, there are a list of fonts to try at the bottom of the **style.css** file! Guillermo might want to go with something funky and fun for their site, like `"Kablammo"`.

### Size Changes
Currently, the `border-width` is set to be `2px`, and the `click-scale` is set to `1.5`. Changing those numbers will change different things on the site - play around and see what works best!

## Part Four: First Image
Finally, after all that customization, it's time to start finding and placing some pictures! In the **index.html** file, the image code should be found around line `11` under `<div class="gallery">`:

```html
<img src="https://picsum.photos/1000" caption="A random image">
```

Changing that line of code will update the current gallery picture!

### Changing the Image URL
The URL between the first set of `"` and `"` after `src=` points to the image to show. This is called an _attribute_ in HTML.

### Changing the Caption
The `caption` attribute, with text between `"` and `"`, controls the little blurb under the picture.

## Part Five: More Images
Now comes the most important part of this activity: finding and selecting the perfect set of images for your site.