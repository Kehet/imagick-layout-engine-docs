---
title: RowContainer
description: RowContainer
---

`RowContainer` lays out its child items horizontally in a single row. It divides the available width among children, optionally honoring fixed widths for items that specify a `size`, and then draws each child side-by-side.

## Gap

```php
$container->setGap(20); // 20px horizontal space between items
```

## Example
```php
$container = new RowContainer;
$container->addItem(new Rectangle(draw(fill: '#fee2e2')));
$container->addItem(new Rectangle(draw(fill: '#fca5a5')));
$container->addItem(new Rectangle(draw(fill: '#dc2626')));
$container->addItem(new Rectangle(draw(fill: '#450a0a')));

// Draw container onto image
$container->draw($imagick, $x, $y, $width, $height);
```

![Four rectangles placed side-by-side horizontally, each taking an equal share of the width](../../../../assets/row-container.png)

## Template

The same layout as a [template](/imagick-layout-engine-docs/reference/03-templates/):

```json
{
    "type": "row",
    "children": [
        { "type": "rectangle", "fill": "#fee2e2" },
        { "type": "rectangle", "fill": "#fca5a5" },
        { "type": "rectangle", "fill": "#dc2626" },
        { "type": "rectangle", "fill": "#450a0a" }
    ]
}
```
