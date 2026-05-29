<?php

namespace App\Support;

use Illuminate\Support\Facades\Storage;

/**
 * Generátor placeholder obrázků (gradient + text) přes GD.
 * Slouží k naplnění dema bez nutnosti reálných fotek.
 */
class PlaceholderImage
{
    private const FONT_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';
    private const FONT_REG = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';

    /**
     * Barevné palety (od → do) pro pěknou variabilitu pozadí.
     *
     * @var array<int, array{0: array{int,int,int}, 1: array{int,int,int}}>
     */
    private const PALETTES = [
        [[14, 165, 233], [2, 132, 199]],     // modrá
        [[168, 85, 247], [109, 40, 217]],    // fialová
        [[244, 114, 182], [190, 24, 93]],    // růžová
        [[251, 146, 60], [194, 65, 12]],     // oranžová
        [[52, 211, 153], [4, 120, 87]],      // zelená
        [[45, 212, 191], [15, 118, 110]],    // tyrkysová
        [[148, 163, 184], [51, 65, 85]],     // šedá
        [[250, 204, 21], [161, 98, 7]],      // zlatá
        [[96, 165, 250], [30, 58, 138]],     // indigo
        [[239, 68, 68], [153, 27, 27]],      // červená
    ];

    /**
     * Vygeneruje obrázek a uloží jej na 'public' disk pod daným relativním path.
     * Pokud už existuje, přeskočí (idempotentní pro opakovaný seed).
     *
     * @return string Relativní cesta v rámci public disku (pro uložení do DB).
     */
    public static function generate(
        string $relativePath,
        string $label,
        ?string $subtitle = null,
        int $width = 1920,
        int $height = 1080,
        ?int $seed = null,
    ): string {
        $disk = Storage::disk('public');

        if ($disk->exists($relativePath)) {
            return $relativePath;
        }

        $palette = self::PALETTES[($seed ?? abs(crc32($label))) % count(self::PALETTES)];

        $img = imagecreatetruecolor($width, $height);
        self::drawGradient($img, $width, $height, $palette[0], $palette[1]);
        self::drawPattern($img, $width, $height);
        self::drawVignette($img, $width, $height);
        self::drawText($img, $width, $height, $label, $subtitle);

        // Vykreslení do paměti a uložení přes Storage (respektuje práva/disk).
        ob_start();
        imagejpeg($img, null, 88);
        $binary = ob_get_clean();
        imagedestroy($img);

        $disk->put($relativePath, $binary);

        return $relativePath;
    }

    /** Lineární diagonální gradient mezi dvěma barvami. */
    private static function drawGradient($img, int $w, int $h, array $from, array $to): void
    {
        $steps = max($w, $h);
        for ($i = 0; $i < $steps; $i++) {
            $t = $i / $steps;
            $r = (int) ($from[0] + ($to[0] - $from[0]) * $t);
            $g = (int) ($from[1] + ($to[1] - $from[1]) * $t);
            $b = (int) ($from[2] + ($to[2] - $from[2]) * $t);
            $color = imagecolorallocate($img, $r, $g, $b);
            // Diagonální čáry pro jemný směr gradientu.
            imageline($img, $i, 0, 0, $i, $color);
            imageline($img, $w, $i, $i, $h, $color);
        }
        // Jistota vyplnění – horní vrstva přes celý obraz nejde, proto i klasický svislý fallback.
        for ($y = 0; $y < $h; $y++) {
            $t = $y / $h;
            $r = (int) ($from[0] + ($to[0] - $from[0]) * $t);
            $g = (int) ($from[1] + ($to[1] - $from[1]) * $t);
            $b = (int) ($from[2] + ($to[2] - $from[2]) * $t);
            $color = imagecolorallocatealpha($img, $r, $g, $b, 30);
            imageline($img, 0, $y, $w, $y, $color);
        }
    }

    /** Jemné průhledné kruhy pro vizuální zajímavost. */
    private static function drawPattern($img, int $w, int $h): void
    {
        imagealphablending($img, true);
        $white = imagecolorallocatealpha($img, 255, 255, 255, 110);
        for ($i = 0; $i < 6; $i++) {
            $d = (int) ($h * (0.4 + $i * 0.25));
            $cx = (int) ($w * (0.15 + $i * 0.14));
            $cy = (int) ($h * (0.2 + ($i % 3) * 0.3));
            imagefilledellipse($img, $cx, $cy, $d, $d, $white);
        }
    }

    /** Tmavší okraje (vignette) pro lepší čitelnost textu. */
    private static function drawVignette($img, int $w, int $h): void
    {
        $band = (int) ($h * 0.45);
        for ($i = 0; $i < $band; $i++) {
            $alpha = (int) (110 - ($i / $band) * 110);
            if ($alpha <= 0) {
                break;
            }
            $color = imagecolorallocatealpha($img, 0, 0, 0, 127 - (int) ($alpha / 2));
            imageline($img, 0, $h - $i, $w, $h - $i, $color);
        }
    }

    private static function drawText($img, int $w, int $h, string $label, ?string $subtitle): void
    {
        $white = imagecolorallocate($img, 255, 255, 255);
        $shadow = imagecolorallocatealpha($img, 0, 0, 0, 70);

        $titleSize = (int) ($h * 0.075);
        $bbox = imagettfbbox($titleSize, 0, self::FONT_BOLD, $label);
        $textW = $bbox[2] - $bbox[0];
        $x = (int) (($w - $textW) / 2);
        $y = (int) ($h * 0.56);

        imagettftext($img, $titleSize, 0, $x + 3, $y + 3, $shadow, self::FONT_BOLD, $label);
        imagettftext($img, $titleSize, 0, $x, $y, $white, self::FONT_BOLD, $label);

        if ($subtitle) {
            $subSize = (int) ($h * 0.032);
            $sbox = imagettfbbox($subSize, 0, self::FONT_REG, $subtitle);
            $subW = $sbox[2] - $sbox[0];
            $sx = (int) (($w - $subW) / 2);
            $sy = (int) ($y + $h * 0.07);
            $light = imagecolorallocatealpha($img, 255, 255, 255, 30);
            imagettftext($img, $subSize, 0, $sx, $sy, $light, self::FONT_REG, $subtitle);
        }
    }
}
