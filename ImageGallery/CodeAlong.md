# Code-Along: Image Gallery Website
In this activity, select and place images for your own website gallery!

## Part One: Setup
Development will take place in [HyTOP](https://hylandtechoutreach.github.io/coding-activities/GeneralTips#hytop).

1. Click the link to go the starter project: [https://hytop.onrender.com/e/image-gallery](https://hytop.onrender.com/e/image-gallery)
1. In HyTOP, click the "fork" button in the upper left to create your own editable copy of the project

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

>Note that only the normal words should change - the `<h1>`, `</h1>`, `<p>` and `</p>` should all remain the same

Make sure to save the file by clicking the "Save" button in the upper left. Then, you should see the text update on your site!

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

Make sure to save the file to see the colors change!

### Font Change
The current font is set to `"Consolas"`, which might be a little boring. Luckily, there are a list of fonts to try at the bottom of the **style.css** file! Guillermo might want to go with something funky and fun for their site, like `"Kablammo"`. As always, make sure to save the file.

### Size Changes
Currently, the `border-width` is set to be `2px`, and the `click-scale` is set to `1.5`. Changing those numbers will change different things on the site - play around and see what works best!

## Part Four: First Image
Finally, after all that customization, it's time to start finding and placing some pictures! In the **index.html** file, the image code should be found around line `11` under `<div class="gallery">`:

```html
<img src="https://picsum.photos/1000" caption="A random image">
```

Changing that line of code will update the current gallery picture!

### Finding a New Picture
To replace the current image, a new image will be required - so find one!

1. Open a new browser tab and go to somewhere like [Google Images](https://google.com/images/) or [Bing Images](https://www.bing.com/images/search?q=google+images&form=HDRSC3&first=1)
1. Search for something appropriate (if you're Guillermo, maybe search for [Gucci Cat Ad](https://www.google.com/search?sca_esv=36dda3bfb8333fa2&rlz=1C1GCEA_enUS1114US1114&sxsrf=AKL5yDghUx2_w8qXDjyRfhFCmyTVq5RZAw:1797273553943&udm=2&fbs=ACAhTvwdifjn2dKXmjtOfBxVFl_koHVe5RLSnJlTH2QYaq_YVWJKALjCNlIJviHEZmQkH1v0iYpCrBG8JThOi_XJE2meg5X4qxN2dFuej1xsn0G4PSc0mGeTItWOtg9wbuaWaCbQfp1oAPt_0mg8zGaHwxcuJM3owQr8eChllrRbYNVeVXcAFQYgDwAPpvUMKU7bRnCoYppxLb6QjqM9dis_FBEmr_iBKg&q=gucci+cat+ad&sa=X&sqi=2&ved=2ahUKEwj8u_zdxdOYAxWthIkEHcOpBysQtKgLegQIGxAB&biw=1920&bih=959&dpr=1))
1. Click on the image you would like to use
1. When it appears, right click and select "Copy image link"
    - Do not copy the image itself, that will not work!
    - On Google Chrome, it will say "Copy image address"

Now, the image address is stored on the clipboard!

### Changing the Image URL
On the `<img` line of code, removing the `https://picsum.photos/1000` from in between `"` and `"`. Then, paste the newly copied URL right between them! It should look something like this:

```html
<img src="https://hylandtechoutreach.github.io/coding-activities/Assets/Gallery/Gucci.webp" caption="A random image">
```

Save the file to see the new picture appear!

### Changing the Caption
The `caption` attribute, with text between `"` and `"`, controls the little blurb under the picture. Change that as well to say something about your new image:

```html
<img src="https://hylandtechoutreach.github.io/coding-activities/Assets/Gallery/Gucci.webp" caption="Ad for Gucci">
```

## Part Five: More Images
Now comes the most important part of this activity: finding and selecting the perfect set of images for your site. Generally, follow this process:

1. Go to [Google Images](https://images.google.com/) or find another place to search
1. Find a suitable image
1. Click the image to load it, then right click
1. Copy the URL for the image with "Copy image link"
1. Go back into the code
1. Add a new `<img src="" caption="">` element under the existing `<img>` code
1. Paste the URL between `"` and `"` after `src=`
1. Type a text caption between `"` and `"` after `caption=`
1. Repeat!

Try to be selective about which images you add to your site, but see if you can add at least five!

## THE END
By the end of the time, your HTML code may look something like [this](https://hytop.onrender.com/pf/image-gallery-ads):

```html
<html>
  <head>
    <link href="style.css" rel="stylesheet" />
  </head>
  <body>
    <div class="top">
      <h1>GUILLERMO'S GALLERY</h1>
      <p>images of old ads and nothing else</p>
    </div>
    <div class="gallery">
      <img src="https://hylandtechoutreach.github.io/coding-activities/Assets/Gallery/Gucci.webp" caption="Ad for Gucci">
      <img src="https://hylandtechoutreach.github.io/coding-activities/Assets/Gallery/Computer.jpg" caption="Ad for Computer">
      <img src="https://hylandtechoutreach.github.io/coding-activities/Assets/Gallery/Garcons.jpg" caption="Ad for Garçons">
      <img src="https://hylandtechoutreach.github.io/coding-activities/Assets/Gallery/Mac2.jpg" caption="Ad for Mac">
      <img src="https://hylandtechoutreach.github.io/coding-activities/Assets/Gallery/Egg.jpg" caption="Ad for Egg">
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

_[another example](https://hytop.onrender.com/pf/image-gallery-art)_
