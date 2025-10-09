"""
Professional QR Code Generator for Lorenzo's 18th Birthday Tableau
===================================================================

This module creates elegant, high-quality QR cod\es with custom styling
specifically designed for special events and celebrations.

Author: Professional QR Generator
Version: 2.0
"""

import os
import sys
from pathlib import Path
from typing import Tuple, Optional
from dataclasses import dataclass

import qrcode
from qrcode.constants import ERROR_CORRECT_H
from PIL import Image, ImageDraw, ImageFont, ImageFilter


@dataclass
class DesignConfig:
    """Configuration class for QR code design parameters."""
    
    # Color scheme
    gold_color: str = "#d8b421"
    black_color: str = "#0C0C0C"
    shadow_color: str = "#1A1A1A"
    
    # Layout dimensions
    top_space: int = 180
    bottom_space: int = 200
    margin: int = 120
    border_width: int = 4
    
    # QR code settings
    qr_version: int = 2
    qr_box_size: int = 18
    qr_border: int = 1
    
    # Font sizes
    title_font_size: int = 85
    center_font_size: int = 280
    bottom_font_size: int = 80
    
    # Text content
    title_text: str = "18° LORENZO"
    center_text: str = "L"
    bottom_text: str = "TABLEAU"
    qr_data: str = "https://tableau-18-lorenzo.netlify.app/"
    
    # Output settings
    output_dir: str = "imgs"
    output_filename: str = "qr_tableau.png"
    dpi: int = 300


class FontManager:
    """Manages font loading with fallback options."""
    
    PREFERRED_FONTS = {
        'title': [("Cinzel-Bold.ttf", 1.0), ("DejaVuSans-Bold.ttf", 0.85)],
        'center': [("DancingScript-VariableFont_wght.ttf", 1.0), ("DancingScript-VariableFont_wght.ttf", 1.0), ("DancingScript-VariableFont_wght.ttf", 0.9)],
        'bottom': [("Cinzel-Regular.ttf", 1.0), ("DejaVuSans.ttf", 0.85)]
    }
    
    @staticmethod
    def load_font(font_type: str, base_size: int) -> ImageFont.FreeTypeFont:
        """
        Load a font with fallback options.
        
        Args:
            font_type: Type of font ('title', 'center', or 'bottom')
            base_size: Base font size
            
        Returns:
            Loaded font object
        """
        for font_name, size_multiplier in FontManager.PREFERRED_FONTS[font_type]:
            try:
                size = int(base_size * size_multiplier)
                return ImageFont.truetype(font_name, size)
            except IOError:
                continue
        
        # Ultimate fallback
        print(f"⚠️  Warning: Using default font for {font_type}")
        return ImageFont.load_default()


class ProfessionalQRGenerator:
    """Professional QR code generator with advanced styling."""
    
    def __init__(self, config: Optional[DesignConfig] = None):
        """
        Initialize the QR generator.
        
        Args:
            config: Design configuration (uses default if None)
        """
        self.config = config or DesignConfig()
        self._ensure_output_directory()
        self._load_fonts()
    
    def _ensure_output_directory(self) -> None:
        """Create output directory if it doesn't exist."""
        Path(self.config.output_dir).mkdir(parents=True, exist_ok=True)
    
    def _load_fonts(self) -> None:
        """Load all required fonts."""
        print("📝 Loading fonts...")
        self.font_title = FontManager.load_font('title', self.config.title_font_size)
        self.font_center = FontManager.load_font('center', self.config.center_font_size)
        self.font_bottom = FontManager.load_font('bottom', self.config.bottom_font_size)
    
    def _create_qr_code(self) -> Image.Image:
        """
        Generate the base QR code image.
        
        Returns:
            QR code as PIL Image
        """
        print("🔲 Generating QR code...")
        qr = qrcode.QRCode(
            version=self.config.qr_version,
            error_correction=ERROR_CORRECT_H,
            box_size=self.config.qr_box_size,
            border=self.config.qr_border,
        )
        qr.add_data(self.config.qr_data)
        qr.make(fit=True)
        
        return qr.make_image(
            fill_color=self.config.gold_color,
            back_color=self.config.black_color
        ).convert("RGBA")
    
    def _calculate_dimensions(self, qr_img: Image.Image) -> Tuple[int, int, int, int]:
        """
        Calculate canvas dimensions and QR position.
        
        Args:
            qr_img: QR code image
            
        Returns:
            Tuple of (total_width, total_height, qr_x, qr_y)
        """
        qr_w, qr_h = qr_img.size
        total_h = self.config.top_space + qr_h + self.config.bottom_space
        total_w = qr_w + self.config.margin * 2
        qr_x = (total_w - qr_w) // 2
        qr_y = self.config.top_space
        
        return total_w, total_h, qr_x, qr_y
    
    def _draw_text_centered(
        self, 
        draw: ImageDraw.ImageDraw, 
        text: str, 
        y_position: int, 
        font: ImageFont.FreeTypeFont,
        canvas_width: int,
        add_shadow: bool = True
    ) -> None:
        """
        Draw centered text with optional shadow effect.
        
        Args:
            draw: ImageDraw object
            text: Text to draw
            y_position: Vertical position
            font: Font to use
            canvas_width: Width of canvas for centering
            add_shadow: Whether to add shadow effect
        """
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        x_position = (canvas_width - text_width) // 2
        
        # Add subtle shadow for depth
        if add_shadow:
            shadow_offset = 3
            draw.text(
                (x_position + shadow_offset, y_position + shadow_offset),
                text,
                font=font,
                fill=self.config.shadow_color
            )
        
        # Draw main text
        draw.text((x_position, y_position), text, font=font, fill=self.config.gold_color)
    
    def _add_decorative_elements(
        self, 
        canvas: Image.Image, 
        draw: ImageDraw.ImageDraw,
        total_w: int,
        total_h: int
    ) -> None:
        """
        Add decorative borders and corner elements.
        
        Args:
            canvas: Canvas image
            draw: ImageDraw object
            total_w: Total width
            total_h: Total height
        """
        # Main border
        draw.rectangle(
            [(0, 0), (total_w - 1, total_h - 1)],
            outline=self.config.gold_color,
            width=self.config.border_width
        )
        
        # Inner border for elegant double-frame effect
        inner_margin = 12
        draw.rectangle(
            [(inner_margin, inner_margin), (total_w - inner_margin - 1, total_h - inner_margin - 1)],
            outline=self.config.gold_color,
            width=1
        )
        
        # Corner decorations
        corner_size = 30
        corner_offset = 20
        corners = [
            # Top-left
            (corner_offset, corner_offset, corner_offset + corner_size, corner_offset),
            (corner_offset, corner_offset, corner_offset, corner_offset + corner_size),
            # Top-right
            (total_w - corner_offset - corner_size, corner_offset, total_w - corner_offset, corner_offset),
            (total_w - corner_offset, corner_offset, total_w - corner_offset, corner_offset + corner_size),
            # Bottom-left
            (corner_offset, total_h - corner_offset, corner_offset + corner_size, total_h - corner_offset),
            (corner_offset, total_h - corner_offset - corner_size, corner_offset, total_h - corner_offset),
            # Bottom-right
            (total_w - corner_offset - corner_size, total_h - corner_offset, total_w - corner_offset, total_h - corner_offset),
            (total_w - corner_offset, total_h - corner_offset - corner_size, total_w - corner_offset, total_h - corner_offset),
        ]
        
        for coords in corners:
            draw.line(coords, fill=self.config.gold_color, width=3)
    
    def generate(self) -> str:
        """
        Generate the complete professional QR code.
        
        Returns:
            Path to the generated image
        """
        print("🎨 Starting professional QR code generation...")
        
        # Create QR code
        qr_img = self._create_qr_code()
        
        # Calculate dimensions
        total_w, total_h, qr_x, qr_y = self._calculate_dimensions(qr_img)
        qr_w, qr_h = qr_img.size
        
        # Create canvas
        print("🖼️  Creating canvas...")
        canvas = Image.new("RGBA", (total_w, total_h), self.config.black_color)
        draw = ImageDraw.Draw(canvas)
        
        # Add title
        print("✍️  Adding text elements...")
        self._draw_text_centered(draw, self.config.title_text, 50, self.font_title, total_w)
        
        # Paste QR code
        canvas.paste(qr_img, (qr_x, qr_y))
        
        # Add center letter on QR code
        bbox_center = draw.textbbox((0, 0), self.config.center_text, font=self.font_center)
        text_width = bbox_center[2] - bbox_center[0]
        text_height = bbox_center[3] - bbox_center[1]
        
        # Calculate perfect center position
        center_x = (total_w - text_width) // 2 + 15
        center_y = qr_y + (qr_h - text_height) // 2 - 60
        
        # Create an elegant background for the center letter with gradient effect
        letter_bg_size = 320
        letter_bg = Image.new('RGBA', (letter_bg_size, letter_bg_size), (0, 0, 0, 0))
        letter_bg_draw = ImageDraw.Draw(letter_bg)
        
        # Draw multiple circles for a subtle gradient/glow effect
        for i in range(4, 0, -1):
            alpha = 255 - (i * 20)
            circle_size = letter_bg_size - (i * 6)
            offset = (letter_bg_size - circle_size) // 2
            letter_bg_draw.ellipse(
                [(offset, offset), (offset + circle_size, offset + circle_size)],
                fill=(*tuple(int(self.config.black_color[i:i+2], 16) for i in (1, 3, 5)), alpha),
                outline=None
            )
        
        # Main circle with golden border
        letter_bg_draw.ellipse(
            [(2, 2), (letter_bg_size - 2, letter_bg_size - 2)],
            fill=self.config.black_color,
            outline=self.config.gold_color,
            width=5
        )
        
        # Center the background circle on the QR code
        bg_x = (total_w - letter_bg_size) // 2
        bg_y = qr_y + (qr_h - letter_bg_size) // 2
        canvas.paste(letter_bg, (bg_x, bg_y), letter_bg)
        
        draw = ImageDraw.Draw(canvas)  # Refresh draw object
        
        # Add subtle shadow to the letter for depth
        shadow_offset = 2
        shadow_center_x = (total_w - text_width) // 2 + 15
        shadow_center_y = qr_y + (qr_h - text_height) // 2 - 60
        draw.text(
            (shadow_center_x + shadow_offset, shadow_center_y + shadow_offset),
            self.config.center_text,
            font=self.font_center,
            fill=self.config.shadow_color
        )
        
        # Draw the elegant Dancing Script "L" perfectly centered
        draw.text((center_x, center_y), self.config.center_text, font=self.font_center, fill=self.config.gold_color)
        
        # Add bottom text with better spacing - using same font as title for consistency
        bottom_y = qr_y + qr_h + 60
        self._draw_text_centered(draw, self.config.bottom_text, bottom_y, self.font_title, total_w)
        
        # Add decorative elements
        print("💎 Adding decorative elements...")
        self._add_decorative_elements(canvas, draw, total_w, total_h)
        
        # Save with high quality
        output_path = os.path.join(self.config.output_dir, self.config.output_filename)
        print(f"💾 Saving to {output_path}...")
        canvas.save(output_path, dpi=(self.config.dpi, self.config.dpi), quality=95)
        
        return output_path


def main() -> int:
    """
    Main entry point for the QR code generator.
    
    Returns:
        Exit code (0 for success, 1 for error)
    """
    try:
        # Create generator with default configuration
        generator = ProfessionalQRGenerator()
        
        # Generate the QR code
        output_path = generator.generate()
        
        # Success message
        print(f"\n✨ Success! Professional QR code created at: {output_path}")
        print(f"📐 High resolution: {generator.config.dpi} DPI")
        print(f"🎨 Color scheme: Gold ({generator.config.gold_color}) on Black ({generator.config.black_color})")
        
        return 0
        
    except Exception as e:
        print(f"\n❌ Error generating QR code: {e}", file=sys.stderr)
        import traceback
        traceback.print_exc()
        return 1


if __name__ == "__main__":
    sys.exit(main())
