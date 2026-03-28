const Jimp = require('jimp');

async function removeBlackBackground() {
  try {
    const image = await Jimp.read('./public/images/logo.png');
    
    // Iterate over all pixels
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      
      // If the pixel is very dark (black or near black), make it transparent
      // The threshold 30 can be adjusted if there are artifacts
      if (red < 30 && green < 30 && blue < 30) {
        // Calculate an alpha value to fade out edges smoothly
        // max brightness is the brightness level of the dark pixel
        const brightness = Math.max(red, green, blue);
        
        // At brightness=0 (pure black), alpha=0
        // At brightness=30, alpha=255
        const newAlpha = Math.floor((brightness / 30) * 255);
        this.bitmap.data[idx + 3] = newAlpha;
      }
    });

    await image.writeAsync('./public/images/logo-no-bg.png');
    console.log('Successfully created logo-no-bg.png!');
  } catch (error) {
    console.error('Error:', error);
  }
}

removeBlackBackground();
