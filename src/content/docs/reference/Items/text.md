---
title: Text
description: Text
---

`Text` is a drawable item that renders a single-line text string onto an `Imagick` canvas. 
It automatically scales the font size down so the text fits within the provided drawing box, 
and supports alignment via `Gravity`, as well as `margin`, `padding`, and `border`.

## Constructor
```php
public function __construct(
    ImagickDraw $draw,         // Text style: fill, font, font size (starting value), etc.
    string $text,              // The content to draw
    int $initialFontSize = 60, // Starting font size for auto-fit
    int $minFontSize = 10,     // Minimum font size for auto-fit
    Gravity $gravity = Gravity::TOP_LEFT // Text alignment inside the box
)
```

## Example
```php
$draw = draw(fill: 'black');
$draw->setFont('DejaVu-Sans');

$drawBorder = draw(stroke: 'red', strokeWidth: 10);

$text = new Text(
    $draw,
    'Hello World',
    initialFontSize: 72,
    minFontSize: 24,
    gravity: Gravity::CENTER
);

// Optional spacing and border
$text->setMargin(10);
$text->setPadding(8);
$text->setBorder($drawBorder);
$text->setLetterSpacing(2);
$text->setWordSpacing(10);

// Draw onto image
$text->draw($imagick, $x, $y, $width, $height);
```

![The text "Hello World" centered in its box, with margin, padding, and a red border](../../../../assets/text.png)

## Letter and word spacing
- `setLetterSpacing(float $spacing)` adds extra space, in pixels, between characters (proxies `ImagickDraw::setTextKerning()`).
- `setWordSpacing(float $spacing)` adds extra space, in pixels, between words (proxies `ImagickDraw::setTextInterwordSpacing()`).

## Template

The same text as a [template](/imagick-layout-engine-docs/reference/03-templates/):

```json
{
    "type": "text",
    "text": "Hello World",
    "fill": "black",
    "font": "DejaVu-Sans",
    "fontSize": 72,
    "minFontSize": 24,
    "gravity": "center",
    "margin": 10,
    "padding": 8,
    "border": { "stroke": "red", "strokeWidth": 10 },
    "letterSpacing": 2,
    "wordSpacing": 10
}
```
