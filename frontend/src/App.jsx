import { useState } from 'react'

const OUTFITS = [
  // — Talking Head / Big Sister —
  { id: 'white_tee_mom_jeans', label: 'White Tee + Mom Jeans', prompt: 'clean white fitted crew-neck tee tucked into high-waisted light wash mom jeans', negative: 'bikini, formal, gown, bodycon' },
  { id: 'oversized_hoodie', label: 'Oversized Hoodie', prompt: 'oversized dusty lilac pullover hoodie, relaxed fit, ribbed cuffs', negative: 'bikini, formal, tight outfit' },
  { id: 'striped_button_up', label: 'Striped Button-Up', prompt: 'loose white and navy striped cotton button-up shirt, half-tucked, sleeves rolled', negative: 'bikini, bodycon, formal gown' },
  { id: 'ribbed_lounge_set', label: 'Ribbed Lounge Set', prompt: 'matching dusty rose ribbed tank and wide-leg lounge pants', negative: 'bikini, formal, tight bodycon' },
  { id: 'cardigan_cami', label: 'Cardigan + Cami', prompt: 'soft caramel knit cardigan over a white spaghetti strap cami, relaxed open front', negative: 'bikini, tight outfit, heavy formal' },
  { id: 'denim_shirt_dress', label: 'Denim Shirt Dress', prompt: 'oversized chambray shirt dress, belted at waist, midi length', negative: 'bikini, bodycon, formal' },
  { id: 'brunch_wrap_dress', label: 'Sunday Brunch Dress', prompt: 'flowy sage green wrap mini dress, small floral print, flutter sleeves', negative: 'bikini, tight bodycon, wool' },
  { id: 'trench_coat_look', label: 'Belted Trench', prompt: 'camel belted trench coat over a simple white tee and straight-leg trousers', negative: 'bikini, casual crop top, beige tanktop' },
  { id: 'pastel_coord', label: 'Pastel Co-ord', prompt: 'soft pastel lavender matching blazer and wide-leg trouser set', negative: 'bikini, casual, revealing' },
  { id: 'knit_vest_basics', label: 'Knit Vest + Basics', prompt: 'cream cable-knit vest over a long-sleeve white fitted shirt, straight-leg jeans', negative: 'bikini, formal gown, bodycon' },
  { id: 'casual_blazer', label: 'Casual Blazer', prompt: 'oversized sage green blazer, white tee, straight cropped jeans', negative: 'bikini, revealing, formal gown' },
  { id: 'cottagecore_blouse', label: 'Cottagecore Blouse', prompt: 'white eyelet cotton blouse, puff sleeves, slightly sheer, tucked into straight jeans', negative: 'bikini, bodycon, tight outfit' },
  { id: 'linen_wide_set', label: 'Linen Wide-Leg Set', prompt: 'light sage oversized linen button-up shirt, matching wide-leg linen trousers', negative: 'bikini, tight outfit, bodycon, wool' },
  { id: 'sweater_midi_skirt', label: 'Sweater + Midi Skirt', prompt: 'oversized oatmeal chunky sweater tucked into a flowing champagne satin midi skirt', negative: 'bikini, tight outfit, beige tanktop' },
  { id: 'linen_set', label: 'Chill Linen Set', prompt: 'loose linen pants and matching oversized linen shirt, natural cream color', negative: 'tight outfit, bodycon, beige tanktop, wool' },

  // — Lifestyle & Fashion —
  { id: 'all_black_editorial', label: 'All Black Editorial', prompt: 'fitted black turtleneck, high-waisted black wide-leg trousers, matte finish, minimalist', negative: 'casual, bikini, beige, floral' },
  { id: 'white_power_suit', label: 'White Power Suit', prompt: 'tailored white double-breasted blazer, matching wide-leg trousers, structured shoulders', negative: 'casual, bikini, revealing, denim' },
  { id: 'leather_trench', label: 'Leather Trench', prompt: 'glossy caramel leather trench coat, belted, worn open over a black fitted top', negative: 'casual cotton, bikini, linen, wool knit' },
  { id: 'flowy_printed_maxi', label: 'Flowy Printed Maxi', prompt: 'vibrant tropical print halter maxi dress, fluid drape, deep V neckline', negative: 'wool, tight bodycon, formal structured' },
  { id: 'chocolate_coord', label: 'Chocolate Co-ord', prompt: 'chocolate brown fitted crop blazer and matching high-waisted mini skirt', negative: 'casual, bikini, beige, heavy knit' },
  { id: 'cargo_crop', label: 'Cargo + Crop Top', prompt: 'army green cargo trousers, white ribbed micro crop top, utility belt', negative: 'formal, gown, bikini, heavy wool' },
  { id: 'asymmetric_dress', label: 'Asymmetric Hem Dress', prompt: 'structured ivory dress with asymmetric hemline, one shoulder strap', negative: 'casual, bikini, denim, heavy knit' },
  { id: 'velvet_midi', label: 'Velvet Midi Dress', prompt: 'deep burgundy velvet fitted midi dress, square neckline, long sleeves', negative: 'casual, bikini, linen, cotton' },
  { id: 'denim_on_denim', label: 'Double Denim', prompt: 'light wash cropped denim jacket, matching high-waisted flared jeans, street style', negative: 'formal, bikini, satin, silk' },
  { id: 'resort_linen', label: 'Resort Wear', prompt: 'breezy white linen wide-leg pants and matching linen bralette top, open weave', negative: 'heavy wool, formal, tight bodycon' },
  { id: 'structured_mini', label: 'Structured Mini Dress', prompt: 'tailored cobalt blue mini dress, puff sleeves, fitted bodice, above-knee hem', negative: 'casual, bikini, heavy knit, linen' },
  { id: 'plaid_set', label: 'Plaid Blazer Set', prompt: 'oversized black and white plaid blazer, matching micro mini skirt, black opaque tights', negative: 'casual, bikini, summer, beige' },
  { id: 'satin_wide_trousers', label: 'Satin Wide-Leg Look', prompt: 'champagne satin wide-leg trousers, matching satin bandeau, sleek and minimal', negative: 'casual cotton, bikini, heavy wool, denim' },
  { id: 'utility_jumpsuit', label: 'Utility Jumpsuit', prompt: 'olive green belted utility jumpsuit, cinched waist, wide-leg cut, functional pockets', negative: 'formal, bikini, revealing, tight' },
  { id: 'floral_midi', label: 'Floral Midi Dress', prompt: 'cream floral midi wrap dress, dusty rose floral print, flutter sleeves', negative: 'bikini, beige tanktop, wool' },

  // — Seductive & Sexy —
  { id: 'silk_slip_mini', label: 'Silk Slip Mini', prompt: 'bias-cut champagne silk slip dress, thin straps, mid-thigh length, liquid drape', negative: 'heavy wool, casual, chunky knit, cotton' },
  { id: 'mesh_bodysuit_trousers', label: 'Mesh Bodysuit + Trousers', prompt: 'sheer black mesh bodysuit, high-waisted structured black trousers, visible silhouette', negative: 'casual, wool, chunky knit, oversized' },
  { id: 'corset_jeans', label: 'Corset + Low-Rise Jeans', prompt: 'lace-up black satin corset, low-rise dark wash straight jeans, exposed waist', negative: 'casual cotton, loose, oversized, wool' },
  { id: 'cutout_bodycon', label: 'Cut-Out Bodycon', prompt: 'matte black bodycon midi dress with strategic side cut-outs at waist and ribs', negative: 'casual, loose fit, wool, oversized' },
  { id: 'strappy_halter_mini', label: 'Strappy Halter Mini', prompt: 'deep red strappy halter neck mini dress, cowl front, open back, minimal coverage', negative: 'casual cotton, wool, oversized, chunky' },
  { id: 'black_lace_set', label: 'Black Lace Set', prompt: 'delicate black lace bralette and matching high-waist lace shorts, intricate detailing', negative: 'casual, wool, heavy fabric, oversized' },
  { id: 'slit_gown', label: 'High Slit Gown', prompt: 'floor-length black crepe gown with dramatic thigh-high front slit, minimal straps', negative: 'casual, wool, chunky knit, denim' },
  { id: 'satin_wrap_mini', label: 'Satin Wrap Mini', prompt: 'deep plum satin wrap mini dress, low V-neckline, tied waist, draping fabric', negative: 'casual, wool, chunky knit, denim' },
  { id: 'velvet_off_shoulder', label: 'Velvet Off-Shoulder Mini', prompt: 'midnight navy velvet bodycon mini dress, off-shoulder neckline, figure-hugging', negative: 'casual, wool, linen, oversized' },
  { id: 'deep_plunge_jumpsuit', label: 'Deep Plunge Jumpsuit', prompt: 'white wide-leg jumpsuit, deep V plunge neckline to navel, structured shoulders', negative: 'casual cotton, wool, bikini, heavy knit' },
  { id: 'sequin_mini', label: 'Sequin Mini', prompt: 'all-over silver sequin mini dress, spaghetti straps, body-hugging silhouette', negative: 'casual, wool, matte fabric, denim' },
  { id: 'blazer_as_dress', label: 'Blazer As Dress', prompt: 'oversized black blazer worn as a mini dress, double-breasted, wide belt, nothing underneath', negative: 'casual cotton, wool, full coverage, linen' },
  { id: 'red_bikini', label: 'Red Bikini', prompt: 'red triangle string bikini, thin glossy wet fabric, minimal coverage', negative: 'heavy makeup, wool fabric, city background' },
  { id: 'gold_slip_dress', label: 'Gold Satin Slip', prompt: 'champagne gold satin slip mini dress, thin spaghetti straps, backless', negative: 'heavy makeup, wool fabric, casual outfit' },
  { id: 'sheer_chiffon', label: 'Sheer Chiffon Blouse', prompt: 'sheer silk chiffon blouse, gossamer fabric, liquid drape, ivory white, visible beneath', negative: 'wool, knit, cotton, beige, crop top' },

  // — New additions —
  { id: 'tennis_skirt_crop', label: 'Tennis Skirt + Crop', prompt: 'white pleated tennis mini skirt, matching white ribbed crop top, sporty chic clean look', negative: 'formal, bikini, bodycon, heavy knit' },
  { id: 'oversized_denim_jacket', label: 'Oversized Denim Jacket', prompt: 'oversized vintage denim jacket, band tee underneath, high-waisted black skinny jeans', negative: 'formal gown, bikini, satin, silk' },
  { id: 'wrap_blouse_linen', label: 'Wrap Blouse + Linen Pants', prompt: 'soft terracotta wrap blouse tied at waist, straight high-waisted cream linen trousers', negative: 'bikini, bodycon, tight, revealing' },
  { id: 'crochet_set', label: 'Crochet Cover-Up Set', prompt: 'handmade cream crochet long-sleeve top and matching wide-leg pants, open weave texture', negative: 'bikini, bodycon, tight, formal' },
  { id: 'maxi_floral_boho', label: 'Boho Floral Maxi', prompt: 'bohemian floral print maxi dress, smocked bodice, tiered skirt, earthy warm tones', negative: 'bikini, tight bodycon, formal structured, wool' },
  { id: 'satin_coord_sage', label: 'Sage Satin Co-ord', prompt: 'sage green satin matching set, cropped long-sleeve top and wide-leg trousers, elegant minimal', negative: 'casual cotton, bikini, heavy knit, denim' },
  { id: 'oversized_varsity', label: 'Varsity Jacket', prompt: 'cream and navy varsity jacket, white fitted tee, high-waisted straight jeans, casual cool', negative: 'formal, bikini, revealing, satin gown' },
  { id: 'pink_coord_set', label: 'Dusty Pink Co-ord', prompt: 'dusty pink matching ribbed long-sleeve crop top and wide-leg jogger pants, cozy chic', negative: 'bikini, formal gown, tight bodycon' },
  { id: 'vintage_band_tee', label: 'Vintage Band Tee', prompt: 'oversized faded vintage band tee knotted at waist, high-waisted light wash denim shorts', negative: 'formal, bikini, satin gown, tight bodycon' },
  { id: 'plisse_set', label: 'Plissé Midi Set', prompt: 'dusty mauve plissé pleated matching crop top and midi skirt co-ord, elegant texture', negative: 'casual, denim, heavy knit, bikini' },
  { id: 'latex_bodysuit', label: 'Latex Bodysuit', prompt: 'jet black latex bodysuit, high cut leg, glossy wet-look material, body-hugging silhouette', negative: 'casual cotton, wool, loose, oversized' },
  { id: 'feather_trim_top', label: 'Feather Trim Top', prompt: 'ivory satin cami top with delicate feather trim at neckline, paired with tailored trousers', negative: 'casual, denim, heavy knit, bikini' },
  { id: 'draped_jersey', label: 'Draped Jersey Dress', prompt: 'draped asymmetric jersey midi dress, one shoulder, soft neutral stone color, fluid movement', negative: 'casual, bikini, heavy wool, structured stiff' },
  { id: 'cutout_crop_trousers', label: 'Cut-Out Crop + Trousers', prompt: 'black structured crop top with geometric cut-outs, high-waisted black wide-leg trousers', negative: 'casual, bikini, full coverage, wool' },
  { id: 'sheer_skirt_bralette', label: 'Sheer Maxi Skirt + Bralette', prompt: 'black satin bralette, floor-length sheer organza skirt, visible legs through fabric', negative: 'casual, wool, heavy coverage, denim' },
  { id: 'button_down_knotted', label: 'Knotted Button-Down', prompt: 'white oversized button-down shirt knotted at waist showing midriff, high-waisted denim shorts', negative: 'formal, bikini, satin gown, bodycon' },
  { id: 'slip_over_tshirt', label: 'Slip Dress Over Tee', prompt: '90s style slip dress over white fitted tee, layered look, casual cool editorial', negative: 'formal gown, bikini, tight bodycon, heavy knit' },
  { id: 'ruched_mini', label: 'Ruched Mini Dress', prompt: 'dusty rose ruched bodycon mini dress, gathered fabric, thin straps, smooth fitted silhouette', negative: 'casual loose, wool, heavy knit, formal gown' },
  { id: 'mesh_overlay_dress', label: 'Mesh Overlay Dress', prompt: 'black mini dress with full-length mesh overlay, delicate scattered rhinestone detail', negative: 'casual, wool, heavy knit, oversized' },
  { id: 'structured_blazer_shorts', label: 'Blazer + Shorts', prompt: 'tailored ivory structured blazer, matching high-waisted tailored shorts, professional chic', negative: 'casual, bikini, revealing, heavy knit' },
]

const MAKEUPS = [
  // — Talking Head / Big Sister —
  { id: 'bare_face', label: 'Bare Face', prompt: 'bare face, no makeup, natural skin texture and pores', negative: 'heavy makeup, red lipstick, foundation, lashes' },
  { id: 'skin_tint', label: 'Skin Tint', prompt: 'sheer skin tint, barely-there coverage, natural dewy glow', negative: 'heavy makeup, full coverage, bold lip' },
  { id: 'bb_cream_glow', label: 'BB Cream Glow', prompt: 'light BB cream, dewy finish, natural brown brow, peachy clear lip gloss', negative: 'heavy makeup, red lipstick, smoky eye' },
  { id: 'fresh_faced', label: 'Fresh-Faced', prompt: 'light concealer under eyes, natural brows, clear mascara, tinted lip balm', negative: 'heavy makeup, dramatic eye, bold lip' },
  { id: 'monochrome_peach', label: 'Monochrome Peach', prompt: 'soft peach blush on cheeks and lids, matching peach lip, sheer dewy skin', negative: 'heavy makeup, red lipstick, smoky eye' },
  { id: 'brown_mascara_only', label: 'Mascara Only', prompt: 'brown mascara only, natural brows, bare lips, fresh dewy skin, no other makeup', negative: 'heavy makeup, bold lip, smoky eye, foundation' },
  { id: 'coral_fresh', label: 'Coral Fresh', prompt: 'coral blush, natural brows, coral-tinted lip balm, dewy hydrated skin', negative: 'heavy smoky eye, red lip, full glam' },
  { id: 'sleepy_girl', label: 'Sleepy Girl Makeup', prompt: 'diffused pink blush on nose and cheeks, glossy lips, no mascara, effortless skin', negative: 'heavy makeup, smoky eye, bold lip, lashes' },
  { id: 'natural_lash', label: 'Natural Lash Look', prompt: 'individual natural lash extensions look, clean skin, nude gloss, brushed brows', negative: 'heavy makeup, bold eye, dark lip' },
  { id: 'glossy_lip_only', label: 'Glossy Lip Only', prompt: 'no eye makeup, high-shine clear gloss on lips, moisturized natural skin', negative: 'heavy eye, smoky, mascara, foundation' },
  { id: 'warm_bronze_lite', label: 'Warm Bronze Lite', prompt: 'light bronzer sweep, brushed-up brows, warm nude lip, sun-kissed skin, no eye makeup', negative: 'smoky eye, heavy lashes, bold dark lip' },
  { id: 'freckle_natural', label: 'Freckles Forward', prompt: 'light coverage showing natural skin, tinted moisturizer, soft groomed brow, bare lip', negative: 'full coverage, heavy makeup, bold lip, lashes' },
  { id: 'cup_of_coffee_makeup', label: 'No-Makeup Glow', prompt: 'SPF moisturizer glow, fluffy brushed brows, peachy lip balm, zero coverage', negative: 'heavy lashes, bold eye, red lip, foundation' },
  { id: 'soft_everyday', label: 'Soft Everyday', prompt: 'soft powder coverage, light brown shadow on lids, wispy lashes, soft nude lip', negative: 'heavy smoky eye, bold red lip, full glam' },
  { id: 'cold_girl_makeup', label: 'Cold Girl Blush', prompt: 'rosy red blush on nose and cheeks, glossy lips, no mascara, bare skin texture showing', negative: 'heavy eye, bold lip, full foundation, lashes' },

  // — Lifestyle & Fashion —
  { id: 'clean_girl', label: 'Clean Girl', prompt: 'slicked defined brows, blush draping on cheeks, glossy lip, skin-first dewy base, minimalist', negative: 'heavy smoky eye, dark lip, full glam' },
  { id: 'glass_skin', label: 'Glass Skin', prompt: 'ultra-dewy glass skin finish, precise brows, subtle inner-corner highlight, nude lip', negative: 'matte skin, heavy coverage, bold lip, smoky' },
  { id: 'graphic_liner', label: 'Graphic Liner', prompt: 'precise black graphic cat-eye liner shape, clean minimal skin, nude lip, defined brow', negative: 'smoky blended, heavy shadow, bold lip, overdone' },
  { id: 'blush_drape', label: 'Blush Drape', prompt: 'heavy flushed blush swept across nose bridge and under eyes, clear gloss, minimal base', negative: 'no blush, heavy eye, dark lip, matte skin' },
  { id: 'fox_eye', label: 'Fox Eye', prompt: 'elongated lifted cat-eye liner flick, brushed-up straight brow, bare skin, nude lip', negative: 'round eye, smoky blended, bold lip, full coverage' },
  { id: 'warm_editorial', label: 'Warm Editorial', prompt: 'terracotta eyeshadow wash, bronzed glowing skin, warm brown nude lip, fluffy brows', negative: 'cool tones, heavy black liner, dark lip' },
  { id: 'model_off_duty', label: 'Model Off Duty', prompt: 'strong groomed brow, light mascara, barely-there base, soft pink lip gloss, dewy', negative: 'heavy glam, full coverage, smoky eye' },
  { id: 'bold_brow', label: 'Statement Brow', prompt: 'bold defined thick laminated brows, clean minimal base, nude gloss, no eye makeup', negative: 'thin brow, heavy eye shadow, bold dark lip' },
  { id: 'pink_editorial', label: 'Pink Editorial', prompt: 'cotton candy pink eyeshadow wash on lids, matching pink lip, dewy skin, clean face', negative: 'brown tones, heavy black liner, red lip' },
  { id: 'latte_makeup', label: 'Latte Makeup', prompt: 'warm brown tones throughout, bronzed skin, brown liner wing, latte nude lip', negative: 'cool tones, pink, heavy black liner, red lip' },
  { id: 'soap_brow', label: 'Soap Brow Look', prompt: 'laminated fluffy soap brows, clean bright skin, soft blush, glossy lip, no eye shadow', negative: 'thin brow, heavy eye makeup, dark lip' },
  { id: 'editorial_red_eye', label: 'Red Eye Shadow', prompt: 'diffused red eyeshadow wash on lids and lower lash line, clean skin, nude lip, editorial', negative: 'natural no-makeup, heavy black liner, bold lip' },
  { id: 'disco_glam_subtle', label: 'Subtle Disco Glitter', prompt: 'scattered fine glitter on inner corners and brow bone, dewy skin, nude gloss, editorial', negative: 'matte, no shimmer, heavy coverage, bold dark lip' },
  { id: 'copper_metallic', label: 'Copper Metallic Eye', prompt: 'vibrant copper metallic pigment on lids, black lower lash liner, nude lip, glowing skin', negative: 'matte eye, cool tones, dark lip' },
  { id: 'cold_editorial', label: 'Cold Editorial', prompt: 'cool-toned silver eyeshadow, pale skin tone base, icy pink lip, precise brow', negative: 'warm tones, bronze, red lip, natural no-makeup' },

  // — Seductive & Sexy —
  { id: 'full_glam', label: 'Full Glam', prompt: 'full coverage matte foundation, dramatic warm smoky eye, bold false lash, deep nude lip', negative: 'no makeup, bare face, natural skin, light coverage' },
  { id: 'smoky_black', label: 'Classic Smoky Eye', prompt: 'intense black smoky eye, blended outer corners, tight black waterline, nude glossy lip', negative: 'no eye makeup, natural, clean girl, bare face' },
  { id: 'red_lip_classic', label: 'Classic Red Lip', prompt: 'full matte base, classic red lip with liner, defined brows, minimal eye makeup', negative: 'heavy eye, smoky, bare face, natural' },
  { id: 'bronze_goddess', label: 'Bronze Goddess', prompt: 'deep bronze and copper smoky eye, highlighted cheekbones, nude brown liner lip, sun-kissed', negative: 'cool tones, pale, no highlight, bare face' },
  { id: 'dark_berry_lip', label: 'Dark Berry Lip', prompt: 'vampy dark berry plum lip, clean light eye, sculpted contoured cheek, matte flawless skin', negative: 'natural lip, glossy, bare face, no makeup' },
  { id: 'sultry_liner', label: 'Sultry Liner', prompt: 'tight black waterline, smudged lower lash line kohl, glossy nude lip, dewy skin', negative: 'no liner, clean eye, bare face, natural light look' },
  { id: 'cut_crease_glam', label: 'Cut Crease', prompt: 'sharp cut crease in champagne and deep brown, dramatic false lashes, nude lip, contoured face', negative: 'no eye makeup, natural, bare face, simple' },
  { id: 'wet_look_skin', label: 'Wet Look Skin', prompt: 'extreme glassy wet skin finish, light eye, strobing highlight, high-shine gloss, luminous', negative: 'matte skin, no highlight, heavy eye, natural' },
  { id: 'noir_makeup', label: 'Noir', prompt: 'deep kohl-rimmed eyes, deep plum lip, heavy contoured face, dramatic lash extensions', negative: 'natural, no makeup, light, pastel, clean girl' },
  { id: 'champagne_smoky', label: 'Champagne Smoky', prompt: 'champagne gold smoky eye, blended outer smoke in brown, nude glossy lip, dewy skin', negative: 'no shimmer, matte, bare face, natural' },
  { id: 'cat_eye_glam', label: 'Cat Eye Glam', prompt: 'precise sharp cat-eye flick, full dramatic lashes, contoured face, red-nude lip, matte base', negative: 'natural eye, no liner, bare face, light makeup' },
  { id: 'bold_contour_glam', label: 'Bold Contour', prompt: 'heavy nose contour and cheekbone highlight, dramatic brows, nude lip, lash extensions', negative: 'no contour, natural, bare face, dewy minimal' },
  { id: 'goth_glam', label: 'Goth Glam', prompt: 'matte porcelain base, heavy black smoky eye, dark black-plum lip liner with nude fill, dramatic', negative: 'natural, bare face, warm tones, glowing skin' },
  { id: 'old_hollywood', label: 'Old Hollywood', prompt: 'classic winged liner, full false lashes, heavy contoured face, classic deep red lip, matte skin', negative: 'natural, no makeup, modern, dewy skin, bare' },
  { id: 'dewy_glam', label: 'Dewy Glam', prompt: 'dewy luminous skin, warm bronze eye, glossy nude pink lip, subtle highlight, lash extensions', negative: 'matte, no highlight, bare face, natural' },

  // — New additions —
  { id: 'ombre_lip', label: 'Ombré Lip', prompt: 'Korean-style ombré gradient lip, deeper center fading to bare outer lip, soft dewy skin', negative: 'heavy full lip, dark lip, smoky eye, full glam' },
  { id: 'peach_monochrome', label: 'Peach Monochrome', prompt: 'warm peach tones on eyes, cheeks and lips, monochromatic soft harmony, dewy fresh skin', negative: 'cool tones, dark lip, heavy smoky eye' },
  { id: 'no_foundation_glow', label: 'No-Foundation Glow', prompt: 'zero foundation, skin showing naturally, only concealer, glowing hydrated skin, tinted balm', negative: 'full coverage, matte skin, heavy foundation' },
  { id: 'mauve_eye', label: 'Mauve Eye', prompt: 'dusty mauve eyeshadow blended softly on lid, brushed brows, matching mauve-pink lip', negative: 'bare face, no makeup, bold dark lip, heavy black liner' },
  { id: 'douyin_makeup', label: 'Douyin Makeup', prompt: 'Chinese Douyin style: glossy dewy skin, feathered brows, rosy flush cheeks, glossy pink lip', negative: 'matte, smoky, heavy coverage, dark bold lip' },
  { id: 'floating_liner', label: 'Floating Liner', prompt: 'graphic floating eyeliner above crease, clean skin, nude lip, editorial avant-garde look', negative: 'natural, no liner, heavy coverage, full glam' },
  { id: 'white_liner_inner', label: 'White Inner Corner', prompt: 'white eyeliner on waterline and inner corners, brightening effect, glossy lip, clean skin', negative: 'dark eye, smoky, heavy coverage, dark lip' },
  { id: 'halo_eye', label: 'Halo Eye', prompt: 'champagne gold halo eye, darker outer and inner corners, glowing center lid, nude lip', negative: 'matte, no shimmer, natural no-makeup, bold lip' },
  { id: 'architectural_brow', label: 'Architectural Brow', prompt: 'sharp architectural defined brows, precisely drawn, straight Mugler-inspired brow shape, nude face', negative: 'soft brow, natural brow, heavy eye shadow, bold lip' },
  { id: 'jelly_gloss', label: 'Jelly Gloss Lip', prompt: 'ultra glossy jelly lip gloss in clear or sheer pink, plump wet-look lips, clean minimal skin', negative: 'matte lip, dark lip, heavy eye, smoky' },
  { id: 'euphoria_glitter', label: 'Euphoria Glitter', prompt: 'scattered rhinestone gems and glitter at outer corners and temples, editorial festival look', negative: 'natural, no makeup, clean girl, matte' },
  { id: 'sun_kissed_bronze', label: 'Sun-Kissed Bronze', prompt: 'bronzed sun-kissed skin, sun-bleached brow, freckles enhanced, coral-bronze lip, no eye shadow', negative: 'pale, heavy coverage, smoky eye, cool tones' },
  { id: 'editorial_blue_liner', label: 'Blue Graphic Liner', prompt: 'cobalt blue graphic liner wing, clean skin, nude lip, striking editorial eye', negative: 'natural eye, no liner, warm tones, full glam' },
  { id: 'sheer_berry_lip', label: 'Sheer Berry Lip', prompt: 'sheer translucent berry stain lip, barely-there wash of color, clean dewy skin', negative: 'heavy glam, smoky eye, full coverage, bold dark lip' },
  { id: 'skin_texture_glow', label: 'Skin Texture Glow', prompt: 'intentional skin texture shown, pores visible, zero coverage, glow oil on skin, natural brow', negative: 'full coverage foundation, matte, airbrushed, heavy makeup' },
  { id: 'rose_gold_eye', label: 'Rose Gold Eye', prompt: 'rose gold metallic shimmer on lids, defined lashes, glossy nude lip, flushed cheeks', negative: 'matte, no shimmer, heavy dark, bare face' },
  { id: 'no_liner_lash', label: 'Lashes No Liner', prompt: 'dramatic individual lash lift no liner look, dewy skin, brushed brow, peach nude lip', negative: 'heavy liner, smoky, dark lip, full coverage' },
  { id: 'monochrome_terracotta', label: 'Terracotta Monochrome', prompt: 'terracotta rust tones on eyes and lips, matching flush cheeks, warm matte skin, cohesive', negative: 'cool pink tones, no makeup, pale, heavy black liner' },
  { id: 'glass_lip', label: 'Glass Lip', prompt: 'glass skin base, no eye makeup, extreme high-shine glass lip gloss, lit-from-within skin', negative: 'matte lip, heavy eye, smoky, dark lip, full glam' },
  { id: 'barely_there_liner', label: 'Barely-There Liner', prompt: 'ultra thin precise brown liner along upper lash line only, natural lashes, nude skin, gloss', negative: 'heavy smoky, bold liner, full glam, dark lip' },
]

const SCENES = [
  // — Talking Head / Big Sister —
  { id: 'living_room_sofa', label: 'Living Room Sofa', prompt: 'bright airy living room, white sofa, monstera plant, afternoon soft natural light', negative: 'outdoor, dark, moody, nightclub' },
  { id: 'bedroom_morning', label: 'Bedroom Morning', prompt: 'cozy bedroom, white linen bed in soft focus background, warm morning window light', negative: 'outdoor, urban street, nightclub, dark' },
  { id: 'kitchen_coffee', label: 'Kitchen Coffee Corner', prompt: 'modern bright kitchen, marble countertop, coffee mug, morning golden light from window', negative: 'outdoor, dark studio, nightclub, beach' },
  { id: 'home_office', label: 'Home Office', prompt: 'minimal home office setup, white desk, bookshelf background, soft side window light', negative: 'outdoor, beach, nightclub, dark moody' },
  { id: 'balcony_morning', label: 'Balcony Morning', prompt: 'apartment balcony, potted plants, soft-focus city view, morning warm golden light', negative: 'indoor, nightclub, dark, moody studio' },
  { id: 'reading_nook', label: 'Reading Nook', prompt: 'cozy window seat with cushions, sheer curtain diffused light, stack of books background', negative: 'outdoor, nightclub, dark, urban street' },
  { id: 'sofa_bouclé', label: 'Aesthetic Sofa', prompt: 'cream bouclé sofa background close-up, soft throw blanket, warm ambient light', negative: 'outdoor, beach, nightclub, dark studio' },
  { id: 'sunroom', label: 'Bright Sunroom', prompt: 'glass sunroom, tropical plants, rattan furniture, dappled afternoon natural light', negative: 'dark, nightclub, urban, moody' },
  { id: 'dining_table', label: 'Dining Table', prompt: 'modern dining room, natural wood table, fresh flowers, bright airy afternoon light', negative: 'outdoor, nightclub, dark, moody' },
  { id: 'bathroom_mirror', label: 'Bathroom Mirror', prompt: 'clean bright bathroom, white subway tiles, vanity light ring, morning fresh feel', negative: 'outdoor, nightclub, dark, moody studio' },

  // — Lifestyle & Fashion —
  { id: 'jakarta_specialty_cafe', label: 'Jakarta Specialty Café', prompt: 'modern specialty coffee shop, exposed brick, wood tables, warm afternoon ambient light', negative: 'outdoor nature, beach, nightclub, dark studio' },
  { id: 'rooftop_golden_hour', label: 'Rooftop Golden Hour', prompt: '30th-floor Jakarta rooftop terrace, golden hour skyline, warm orange sky, tropical clouds', negative: 'indoor, dark, nightclub, forest' },
  { id: 'hotel_lobby_marble', label: 'Luxury Hotel Lobby', prompt: 'grand marble hotel lobby, soaring ceilings, dramatic chandelier, architectural editorial light', negative: 'outdoor, beach, casual, dark alley' },
  { id: 'fashion_boutique', label: 'Fashion Boutique', prompt: 'minimalist white fashion boutique interior, clothing racks background, clean editorial lighting', negative: 'outdoor, beach, dark, nightclub' },
  { id: 'bali_villa_terrace', label: 'Bali Villa Terrace', prompt: 'open-air Bali villa terrace, teak wood floors, lush tropical garden view, golden light', negative: 'indoor, urban, dark, nightclub' },
  { id: 'art_gallery', label: 'Art Gallery', prompt: 'white-walled contemporary art gallery, minimal artwork background, clean overhead lighting', negative: 'outdoor, beach, dark, moody' },
  { id: 'south_jkt_mall', label: 'South Jakarta Mall', prompt: 'premium South Jakarta mall atrium, polished marble floors, luxury brand storefronts, bright', negative: 'outdoor, nature, dark, beach' },
  { id: 'flower_market', label: 'Flower Market', prompt: 'vibrant Indonesian flower market, buckets of tropical flowers, warm morning light', negative: 'indoor studio, dark, urban night, nightclub' },
  { id: 'airport_editorial', label: 'Airport Editorial', prompt: 'modern bright airport terminal, floor-to-ceiling windows, blue sky tarmac outside, editorial', negative: 'dark, nightclub, nature, beach' },
  { id: 'bali_rice_terrace', label: 'Bali Rice Terrace', prompt: 'lush green Bali rice terraces, misty soft morning light, tropical atmosphere', negative: 'indoor, urban, dark, nightclub' },
  { id: 'jakarta_skyline_apt', label: 'Jakarta City View', prompt: 'high-rise apartment floor-to-ceiling window, full Jakarta skyline at blue hour dusk', negative: 'outdoor, beach, nature, dark alley' },
  { id: 'greenhouse', label: 'Botanical Greenhouse', prompt: 'glass greenhouse interior, lush tropical plants, soft diffused natural light overhead', negative: 'urban, dark, nightclub, pool' },
  { id: 'brunch_table', label: 'Styled Brunch Table', prompt: 'beautifully styled brunch table, pastries and flowers, warm soft morning light', negative: 'outdoor, dark, nightclub, beach' },
  { id: 'park_morning', label: 'Tropical Park Morning', prompt: 'lush tropical urban park, jogging path, dappled morning sunlight through tree canopy', negative: 'indoor, dark, nightclub, urban night' },
  { id: 'street_style_jkt', label: 'Jakarta Street Style', prompt: 'busy Jakarta street, blurred traffic background, bright natural daylight, editorial urban', negative: 'indoor studio, beach, dark, nightclub' },

  // — Seductive & Sexy —
  { id: 'bali_infinity_pool', label: 'Bali Infinity Pool', prompt: 'Bali infinity pool edge, ocean horizon background, golden sunset sky, warm light', negative: 'indoor, urban, dark studio, winter' },
  { id: 'moody_bedroom_evening', label: 'Moody Bedroom Evening', prompt: 'dim intimate bedroom, warm amber lamp light, silk sheets, soft shadows, close intimate feel', negative: 'outdoor, bright daylight, urban street, gym' },
  { id: 'rooftop_night', label: 'Rooftop Night', prompt: 'city rooftop at night, glittering skyline backdrop, cool deep blue sky, dramatic', negative: 'indoor, bright daylight, beach, gym' },
  { id: 'luxury_bathtub', label: 'Luxury Bathtub', prompt: 'deep soaking marble bathtub, candles, rose petals, warm amber intimate light', negative: 'outdoor, bright daylight, gym, urban street' },
  { id: 'neon_night_alley', label: 'Neon Night Alley', prompt: 'narrow Jakarta neon night alley, wet pavement reflections, magenta and cyan neon light', negative: 'daylight, bright, outdoor nature, gym' },
  { id: 'hotel_suite_night', label: 'Hotel Suite Night', prompt: 'luxury five-star hotel suite, floor-to-ceiling windows, city light glow, intimate evening', negative: 'outdoor, bright daylight, casual home, gym' },
  { id: 'bali_beach_sunset', label: 'Bali Sunset Beach', prompt: 'pristine Bali beach, golden hour, warm orange sky, slow waves, tropical golden light', negative: 'indoor, urban, dark studio, cold' },
  { id: 'rooftop_pool_golden', label: 'Rooftop Pool', prompt: 'modern rooftop pool, sun lounger, late golden afternoon light, city view background', negative: 'indoor, dark, cold, winter' },
  { id: 'vip_lounge', label: 'VIP Lounge', prompt: 'upscale nightclub VIP section, low amber and violet lighting, plush velvet seating', negative: 'daylight, outdoor, gym, casual home' },
  { id: 'penthouse_terrace_night', label: 'Penthouse Night Terrace', prompt: 'penthouse rooftop terrace at night, dramatic city lights below, dark sky, intimate feel', negative: 'daylight, outdoor nature, casual home' },
  { id: 'dark_studio_dramatic', label: 'Dark Drama Studio', prompt: 'black seamless studio backdrop, single dramatic side key light, deep shadows, editorial', negative: 'bright daylight, outdoor, warm home, beach' },
  { id: 'rainy_window_night', label: 'Rainy Window Night', prompt: 'dark interior, rain-streaked floor-to-ceiling window, soft city lights blurred outside', negative: 'bright daylight, outdoor, beach, gym' },
  { id: 'villa_private_pool', label: 'Private Villa Pool', prompt: 'private villa swimming pool at evening, warm ambient lighting, tiled pool reflection, tropical', negative: 'indoor, dark studio, urban street, cold' },
  { id: 'mirror_room', label: 'Mirror Room', prompt: 'room with full-length mirror reflecting shot, soft backlit glow, intimate editorial composition', negative: 'outdoor, bright daylight, beach, gym' },
  { id: 'bali_beach_club', label: 'Bali Beach Club', prompt: 'upscale Bali beach club, white cabanas, crystal ocean view, golden afternoon light', negative: 'indoor, dark, urban, cold winter' },

  // — New additions —
  { id: 'jakarta_rooftop_day', label: 'Jakarta Rooftop Day', prompt: 'open rooftop in central Jakarta, bright midday sun, hazy blue skyline, tropical heat shimmer', negative: 'indoor, night, dark, cold' },
  { id: 'tv_studio_set', label: 'TV Studio Set', prompt: 'bright television studio set, colorful backdrop, professional broadcast lighting, polished floor', negative: 'outdoor, dark, intimate, moody' },
  { id: 'podcast_studio', label: 'Podcast Studio', prompt: 'minimal aesthetic podcast recording studio, acoustic panels, warm desk lamp, close intimate feel', negative: 'outdoor, beach, nightclub, bright harsh light' },
  { id: 'local_warung', label: 'Indonesian Warung', prompt: 'charming local Indonesian warung, wooden tables, warm afternoon light, tropical plants outside', negative: 'indoor studio, dark, nightclub, cold' },
  { id: 'cozy_bedroom_pink', label: 'Pink Bedroom', prompt: 'aesthetic bedroom with dusty pink walls, cream linen bedding, golden morning light, cozy', negative: 'outdoor, nightclub, dark, moody' },
  { id: 'swimming_pool_day', label: 'Swimming Pool Daytime', prompt: 'bright outdoor swimming pool, turquoise water, white pool tiles, harsh tropical midday sun', negative: 'indoor, dark, nightclub, cold winter' },
  { id: 'bali_temple', label: 'Bali Temple Grounds', prompt: 'ornate Balinese temple entrance, stone carved gate, tropical greenery, soft morning light', negative: 'indoor, dark, nightclub, urban' },
  { id: 'jakarta_kota', label: 'Old Jakarta Kota', prompt: 'colonial heritage building in Jakarta Kota, cream aged facade, dramatic architecture, midday light', negative: 'indoor, dark, nightclub, beach' },
  { id: 'night_pool', label: 'Night Pool', prompt: 'illuminated swimming pool at night, glowing turquoise water reflection, warm poolside lighting', negative: 'daylight, outdoor nature, gym, dark studio' },
  { id: 'jakarta_MRT', label: 'Jakarta MRT Station', prompt: 'sleek modern Jakarta MRT station, clean lines, bright overhead light, commuter editorial feel', negative: 'outdoor nature, beach, dark, nightclub' },
  { id: 'rooftop_cafe', label: 'Rooftop Café', prompt: 'trendy rooftop café, rattan furniture, hanging plants, panoramic city view, golden afternoon', negative: 'indoor, dark, nightclub, cold' },
  { id: 'tropical_villa_pool', label: 'Tropical Villa Pool', prompt: 'tropical villa infinity pool surrounded by lush palm trees, golden afternoon, warm shadow play', negative: 'indoor, dark, urban, cold winter' },
  { id: 'dressing_room', label: 'Fashion Dressing Room', prompt: 'upscale fashion boutique dressing room, full-length mirror, warm vanity light, cream walls', negative: 'outdoor, beach, dark, nightclub' },
  { id: 'izakaya_bar', label: 'Japanese Izakaya', prompt: 'intimate Japanese izakaya, warm amber lantern light, wood counter, bokeh bottle background', negative: 'daylight, outdoor, bright, beach' },
  { id: 'beachfront_walk', label: 'Beachfront Walk', prompt: 'beachfront promenade walk, ocean breeze, warm late afternoon sun, light sand background', negative: 'indoor, dark, nightclub, cold' },
  { id: 'perfume_shoot_bg', label: 'Luxury Editorial Void', prompt: 'seamless gradient warm ivory studio background, professional beauty editorial, clean void', negative: 'outdoor, dark, nightclub, busy background' },
  { id: 'open_field_golden', label: 'Open Field Golden Hour', prompt: 'open grass field, golden hour warm light, long shadows, dreamy soft background, tropical', negative: 'indoor, dark, urban, nightclub' },
  { id: 'mountain_mist', label: 'Highland Mist', prompt: 'cool misty highlands of West Java, rolling green hills, atmospheric fog, early morning light', negative: 'indoor, dark, nightclub, beach, urban' },
  { id: 'cafe_window_seat', label: 'Café Window Seat', prompt: 'cozy café window seat, warm drinks, rain-blurred street outside, soft diffused interior light', negative: 'outdoor, dark studio, nightclub, beach' },
  { id: 'glam_closet', label: 'Walk-In Closet', prompt: 'luxury walk-in wardrobe, rows of clothes, vanity mirror, warm pink-tinted overhead lighting', negative: 'outdoor, dark, nightclub, beach' },
]

const POSES = [
  // — Talking Head / Big Sister —
  { id: 'direct_talk', label: 'Direct Talk', prompt: 'speaking directly to camera, relaxed shoulders open body language, warm engaged expression' },
  { id: 'head_tilt_smile', label: 'Head Tilt Smile', prompt: 'slight head tilt to one side, warm genuine smile, direct eye contact with camera' },
  { id: 'friendly_crossed_arms', label: 'Friendly Crossed Arms', prompt: 'arms loosely crossed, leaning slightly forward, approachable warm smile, relaxed posture' },
  { id: 'hand_chin', label: 'Thoughtful Chin Rest', prompt: 'hand lightly resting under chin, soft thoughtful expression, warm direct gaze to camera' },
  { id: 'leaning_forward', label: 'Leaning In', prompt: 'leaning slightly toward camera, elbows on knees, intimate confiding posture, engaged expression' },
  { id: 'big_open_laugh', label: 'Big Open Laugh', prompt: 'genuine open-mouth laugh, eyes crinkled shut, head slightly back, joyful natural moment' },
  { id: 'storytelling_hands', label: 'Storytelling Hands', prompt: 'hands gesturing naturally mid-sentence, animated expressive face, engaged warm energy' },
  { id: 'eye_roll_playful', label: 'Playful Eye Roll', prompt: 'exaggerated playful eye roll, smirking at camera, relatable humorous expression' },
  { id: 'whisper_lean', label: 'Whisper Lean', prompt: 'leaning close to camera as if sharing a secret, conspiratorial warm smile, wide eyes' },
  { id: 'knowing_smile', label: 'Knowing Smile', prompt: 'soft knowing half smile, direct camera gaze, slightly raised eyebrow, relatable energy' },
  { id: 'pointing_camera', label: 'Pointing At You', prompt: 'finger pointing gently at camera, warm knowing smile, direct engaging eye contact' },
  { id: 'honest_shrug', label: 'Honest Shrug', prompt: 'expressive shoulders shrug, palms up facing camera, honest open face, relatable expression' },
  { id: 'mug_in_hands', label: 'Hot Drink In Hand', prompt: 'holding warm mug with both hands, cozy body language, direct warm eye contact to camera' },
  { id: 'hair_tuck_mid_talk', label: 'Hair Tuck Mid-Talk', prompt: 'tucking hair behind ear mid-sentence, natural unposed candid feeling, warm smile' },
  { id: 'nod_agreement', label: 'Nodding', prompt: 'mid-nod, knowing smile, eyes warm and direct, relatable affirming energy' },

  // — Lifestyle & Fashion —
  { id: 'hand_on_hip', label: 'Hand On Hip', prompt: 'one hand on hip, confident posture, slight smile, shoulders back, direct to camera' },
  { id: 'over_shoulder_walk', label: 'Over Shoulder Walk', prompt: 'mid-stride walking, looking back over shoulder, editorial movement, confident expression' },
  { id: 'leaning_wall', label: 'Leaning Against Wall', prompt: 'leaning casually against wall, one foot kicked back, cool relaxed confident posture' },
  { id: 'full_body_confident', label: 'Full Body Stand', prompt: 'standing tall, confident posture, slight chin tilt upward, direct camera gaze' },
  { id: 'walking_toward_cam', label: 'Walking Toward Camera', prompt: 'walking confidently toward camera, natural arm swing, slight smile, editorial energy' },
  { id: 'sitting_steps', label: 'Sitting On Steps', prompt: 'sitting on steps, elbows on knees, leaning forward, relaxed street style expression' },
  { id: 'holding_bag', label: 'Bag Pose', prompt: 'carrying bag elegantly at side or crook of elbow, fashion editorial stance, slight smile' },
  { id: 'sunglasses_pulldown', label: 'Sunglasses Pull-Down', prompt: 'pulling sunglasses down to peek over them, playful confident look, direct gaze' },
  { id: 'dress_spin', label: 'Dress Spin', prompt: 'mid-spin showing outfit, skirt or hair fanning out, joyful expression, movement blur' },
  { id: 'walking_coffee', label: 'Walking With Coffee', prompt: 'walking confidently with coffee cup in hand, urban editorial, candid natural feel' },
  { id: 'leaning_railing', label: 'Leaning On Railing', prompt: 'both forearms resting on railing, gazing forward or at camera, relaxed city backdrop' },
  { id: 'crossed_legs_seated', label: 'Elegantly Seated', prompt: 'seated with legs crossed elegantly, upright posture, composed editorial expression' },
  { id: 'arms_wide_open', label: 'Arms Wide Open', prompt: 'arms stretched wide open, big genuine smile, free joyful energy, facing camera' },
  { id: 'walk_away', label: 'Walk Away Shot', prompt: 'walking away from camera, looking back slightly over shoulder, editorial movement' },
  { id: 'mirror_pose', label: 'Mirror Reflection', prompt: 'angled toward mirror, phone held naturally, full outfit visible in reflection, candid' },

  // — Seductive & Sexy —
  { id: 'slow_look_up', label: 'Slow Look Up', prompt: 'chin slightly lowered, eyes gazing up at camera, soft parted lips, intense quiet gaze' },
  { id: 'hair_flip', label: 'Hair Flip', prompt: 'mid hair flip, eyes half closed, lips slightly parted, movement sensual and natural' },
  { id: 'lip_touch', label: 'Touching Lip', prompt: 'fingertip lightly touching lower lip, direct smoldering eye contact with camera' },
  { id: 'arched_back', label: 'Arched Back', prompt: 'standing with subtle back arch, chin lifted, shoulders open, confident sensual posture' },
  { id: 'lying_side', label: 'Lying On Side', prompt: 'lying on side, head propped on one hand, direct gaze at camera, relaxed sensual pose' },
  { id: 'hand_in_hair', label: 'Hand In Hair', prompt: 'one hand running slowly through hair, head tilted, eyes soft and direct to camera' },
  { id: 'dropped_shoulder', label: 'Dropped Shoulder', prompt: 'one shoulder dropped low, chin tilted, smoldering half-lidded gaze to camera' },
  { id: 'sitting_floor', label: 'Floor Sitting', prompt: 'sitting gracefully on floor, knees to one side, back straight, looking up at camera' },
  { id: 'collar_trace', label: 'Tracing Neckline', prompt: 'fingers lightly tracing neckline or collar, soft direct gaze, subtle parted lips' },
  { id: 'bare_shoulder_back', label: 'Bare Shoulder Look Back', prompt: 'back partially to camera, bare shoulder prominent, looking back with half smile, intimate' },
  { id: 'reclining_back', label: 'Reclining Back', prompt: 'leaning back on hands, chest open, relaxed confident sensual pose, direct camera gaze' },
  { id: 'parted_lips_intense', label: 'Intense Direct Gaze', prompt: 'direct eye contact, lips slightly parted, no smile, quiet intense smoldering expression' },
  { id: 'hands_on_waist', label: 'Hands On Waist', prompt: 'both hands on waist, hips slightly shifted to one side, direct confident gaze' },
  { id: 'arms_overhead', label: 'Arms Overhead', prompt: 'arms raised gracefully overhead, body elongated, chin up, eyes half-closed or soft' },
  { id: 'doorway_lean', label: 'Doorway Lean', prompt: 'leaning against doorframe, one arm raised overhead on frame, relaxed sensual posture' },

  // — New additions —
  { id: 'phone_in_hand', label: 'On The Phone', prompt: 'phone held to ear, slight smile, looking sideways, candid natural mid-conversation feel' },
  { id: 'mirror_touch', label: 'Touching Mirror', prompt: 'fingertips pressed lightly against mirror, looking at reflection, introspective intimate feel' },
  { id: 'chin_up_proud', label: 'Chin Up Proud', prompt: 'chin lifted high, proud confident expression, direct camera gaze, shoulders relaxed back' },
  { id: 'hands_prayer', label: 'Hands Together', prompt: 'hands pressed together at chest, soft warm smile, grateful or thoughtful expression' },
  { id: 'sunglasses_on', label: 'Sunglasses On', prompt: 'wearing sunglasses, head tilted slightly, cool composed expression, slight smirk' },
  { id: 'eating_food', label: 'Eating Moment', prompt: 'caught mid-bite or sipping drink, candid natural expression, playful unposed feel' },
  { id: 'sitting_window', label: 'Sitting By Window', prompt: 'seated beside large window, soft natural side light, gazing outside, peaceful profile' },
  { id: 'hug_self', label: 'Self Hug', prompt: 'arms wrapped around self in gentle hug, eyes closed or soft, warm cozy body language' },
  { id: 'pointing_up', label: 'Pointing Upward', prompt: 'one finger pointing upward, looking up with bright engaged expression, illustrating a point' },
  { id: 'wrist_to_forehead', label: 'Wrist To Forehead', prompt: 'back of wrist resting on forehead, eyes closed, dramatic but playful editorial expression' },
  { id: 'lying_stomach', label: 'Lying On Stomach', prompt: 'lying on stomach, chin resting on stacked hands, feet up behind, warm direct gaze at camera' },
  { id: 'sitting_counter', label: 'Perched On Counter', prompt: 'sitting on kitchen counter or table edge, feet dangling, relaxed casual confident energy' },
  { id: 'hands_face_frame', label: 'Hands Framing Face', prompt: 'both hands gently cupping cheeks or framing face, soft warm smile, direct camera gaze' },
  { id: 'stretching_morning', label: 'Morning Stretch', prompt: 'arms stretched overhead in morning stretch, eyes soft, relaxed natural candid energy' },
  { id: 'back_to_camera', label: 'Back To Camera', prompt: 'fully facing away from camera, looking over both shoulders not visible, environmental context' },
  { id: 'crouching_down', label: 'Crouching Down', prompt: 'crouching low to ground, knees bent, elbows on knees, looking up directly at camera' },
  { id: 'reading_book', label: 'Reading A Book', prompt: 'holding open book, eyes down reading, soft relaxed expression, natural intellectual vibe' },
  { id: 'jumping_joy', label: 'Jumping For Joy', prompt: 'mid-air jump, genuine joyful expression, hair and outfit in motion, both feet off ground' },
  { id: 'profile_chin_tilt', label: 'Profile Chin Tilt', prompt: 'full side profile, chin slightly lifted, jaw clean line, eyes forward, still and composed' },
  { id: 'kneeling_ground', label: 'Kneeling On Ground', prompt: 'kneeling on both knees, hands resting on thighs, back straight, direct camera gaze, grounded' },
]

const CAMERAS = [
  { id: 'portrait_85', label: 'Portrait 85mm f/1.8', prompt: '85mm portrait lens f/1.8, shallow depth of field, soft background bokeh' },
  { id: 'cinematic_35', label: 'Cinematic 35mm', prompt: '35mm lens f/1.4, cinestill 800T film look, warm halation around light sources' },
  { id: 'street_28', label: 'Street 28mm', prompt: '28mm lens f/4.0, deep focus, sharp environment, street documentary feel' },
  { id: 'medium_format', label: 'Medium Format', prompt: 'medium format 110mm f/2.0, rich tonal range, dramatic subject separation from background' },
  { id: 'iphone_portrait', label: 'iPhone Portrait Mode', prompt: 'iPhone portrait mode, warm computational bokeh, natural color science, 4:5 frame' },
  { id: 'golden_rim_85', label: 'Golden Rim Light', prompt: '85mm f/1.8, strong golden rim backlight, warm hair glow, lens flare' },
  { id: 'film_grain_35mm', label: '35mm Film Grain', prompt: 'shot on 35mm film, visible organic grain, muted saturated tones, natural imperfection' },
  { id: 'fashion_50mm', label: 'Fashion 50mm', prompt: '50mm f/1.4, natural perspective, clean editorial fashion magazine look' },
  { id: 'telephoto_135', label: 'Telephoto 135mm', prompt: '135mm f/2.0, extreme background compression, intimate close-up, subject isolation' },
  { id: 'wide_24mm', label: 'Environmental 24mm', prompt: '24mm f/2.8, wide environmental storytelling, dynamic perspective, context visible' },
  { id: 'polaroid_instant', label: 'Polaroid Instant', prompt: 'polaroid instant camera aesthetic, soft faded colors, white border, slight vignette' },
  { id: 'kodak_gold', label: 'Kodak Gold 200', prompt: 'Kodak Gold 200 film stock look, warm golden tones, slight grain, nostalgic feel' },
  { id: 'fuji_400h', label: 'Fuji 400H Film', prompt: 'Fuji 400H film stock, cool pastel tones, lifted shadows, soft skin rendering' },
  { id: 'cinestill_50d', label: 'CineStill 50D', prompt: 'CineStill 50D daylight film, rich saturated colors, fine grain, cinematic look' },
  { id: 'soft_diffusion', label: 'Black Mist Filter', prompt: '85mm with black mist diffusion filter, dreamy soft glow around highlights, ethereal' },
  { id: 'ring_light_beauty', label: 'Ring Light Beauty', prompt: 'front-facing ring light, circular catchlights in eyes, beauty content even lighting' },
  { id: 'natural_window', label: 'Natural Window Light', prompt: 'soft natural side window light, no artificial lighting, gentle shadows, clean skin' },
  { id: 'golden_hour_handheld', label: 'Golden Hour Handheld', prompt: 'handheld shot in golden hour light, warm lens flare, slight organic movement feel' },
  { id: 'blue_hour', label: 'Blue Hour Exterior', prompt: 'blue hour outdoor lighting, cool blue ambient, warm artificial light sources, dusk' },
  { id: 'studio_beauty_box', label: 'Studio Beauty Softbox', prompt: 'large octabox beauty lighting, even shadow-free skin, clean professional beauty look' },
  { id: 'rembrandt_drama', label: 'Rembrandt Lighting', prompt: 'dramatic single light source, Rembrandt triangle shadow on cheek, moody chiaroscuro' },
  { id: 'backlit_haze', label: 'Backlit Haze', prompt: 'strong backlight creating hair halo and rim, slight lens flare, dreamy haze glow' },
  { id: 'anamorphic', label: 'Anamorphic Lens', prompt: 'anamorphic lens with horizontal flares, oval bokeh, widescreen 2.35:1 cinematic ratio' },
  { id: 'contax_t2', label: 'Contax T2', prompt: 'Contax T2 point-and-shoot film camera aesthetic, sharp center, natural colors, slight vignette' },
  { id: 'leica_m', label: 'Leica M Rangefinder', prompt: 'Leica M rangefinder rendering, precise sharpness, beautiful smooth bokeh falloff, timeless' },
  { id: 'disposable_flash', label: 'Disposable Camera Flash', prompt: 'disposable camera built-in flash, blown highlights, raw unfiltered direct flash look' },
  { id: 'hasselblad_digital', label: 'Hasselblad Digital MF', prompt: 'Hasselblad medium format digital, ultra-clean skin rendering, precise detail, neutral tones' },
  { id: 'vsco_film_grade', label: 'VSCO Film Grade', prompt: 'VSCO film preset, faded black point, warm highlights, lifted shadows, analog feel' },
  { id: 'beauty_closeup_100mm', label: 'Extreme Beauty Close-Up', prompt: 'tight face close-up crop, 100mm macro, studio beauty lighting, skin texture visible' },
  { id: 'full_length_editorial', label: 'Full Length Editorial', prompt: 'full body frame, 50mm, even studio light, editorial fashion framing, head to toe' },
  { id: 'three_quarter', label: 'Three Quarter Frame', prompt: 'three-quarter body crop from mid-thigh up, 85mm, soft directional light, editorial' },
  { id: 'over_shoulder_pov', label: 'Over Shoulder POV', prompt: 'over-the-shoulder perspective, shallow depth of field, intimate viewer point of view' },
  { id: 'hip_level_upshot', label: 'Hip Level Upshot', prompt: 'camera at hip level angled upward, elongating effect, bold dramatic perspective' },
  { id: 'vertical_9_16', label: 'Vertical 9:16 Reels', prompt: 'vertical 9:16 portrait frame, optimized for Instagram Reels, portrait crop, full frame' },
  { id: 'portrait_4_5', label: '4:5 Instagram Portrait', prompt: '4:5 portrait crop, Instagram feed-optimized, slightly wider portrait framing' },
  { id: 'square_1_1', label: 'Square 1:1 Frame', prompt: 'square 1:1 format, classic Instagram crop, centered symmetrical composition' },
  { id: 'widescreen_cinematic', label: 'Widescreen Cinematic', prompt: 'widescreen 16:9 cinematic frame, thin letterbox bars, film look, wide storytelling' },
  { id: 'nikon_f3_vintage', label: 'Vintage 35mm SLR', prompt: 'vintage Nikon F3 SLR aesthetic, classic film photography, timeless rendering, slight vignette' },
  { id: 'candid_telephoto', label: 'Candid Telephoto', prompt: 'long telephoto candid feel, subject caught naturally, paparazzi editorial style' },
  { id: 'super8_vintage', label: 'Super 8 Film', prompt: 'Super 8 vintage film aesthetic, heavy grain, light leaks, nostalgic warm warmth, jitter' },
  { id: 'dutch_angle', label: 'Dutch Angle Tilt', prompt: 'slight camera tilt creating dynamic angular tension, editorial magazine feel' },
  { id: 'tilt_shift', label: 'Tilt-Shift', prompt: 'tilt-shift lens, selective focus horizontal band, soft dreamy blur above and below' },
  { id: 'overhead_flat', label: 'Overhead Flat Lay', prompt: 'directly overhead flat lay composition, symmetrical layout, clean editorial overhead shot' },
  { id: 'drone_aerial', label: 'Aerial Drone', prompt: 'aerial drone top-down perspective, graphic minimal composition, birds-eye view' },
  { id: 'macro_skin_detail', label: 'Macro Skin Detail', prompt: 'extreme macro lens, visible skin pores and texture, ultra-shallow depth of field' },
  { id: 'underwater_cam', label: 'Underwater Shot', prompt: 'underwater housing camera, caustic light patterns on skin, aqua blue light refraction' },
  { id: 'sony_cinema_grade', label: 'Sony Cinema Grade', prompt: 'Sony cinema color science, S-log grade, filmic contrast and color rendition' },
  { id: 'cold_blue_grade', label: 'Cold Blue Grade', prompt: 'desaturated cool blue color grade, editorial fashion feel, muted cool tones' },
  { id: 'warm_film_grade', label: 'Warm Film Grade', prompt: 'warm golden color grade, lifted shadows, vintage feel, warm skin tones' },
  { id: 'high_contrast_bw', label: 'High Contrast B&W', prompt: 'high contrast black and white, deep shadows, bright highlights, timeless dramatic' },

  // — New additions —
  { id: 'split_lighting', label: 'Split Lighting', prompt: 'dramatic split lighting, exactly half face lit half in shadow, graphic editorial look' },
  { id: 'butterfly_lighting', label: 'Butterfly Lighting', prompt: 'classic butterfly beauty lighting, light directly above creating shadow under nose, glamour' },
  { id: 'kino_flo', label: 'Kino Flo Tubes', prompt: 'Kino Flo fluorescent tube lighting, cool even fill, cinematic interview feel, soft diffused' },
  { id: 'practical_lamp', label: 'Practical Lamp Light', prompt: 'only practical lamp as light source, warm amber pool of light, dark moody room surround' },
  { id: 'neon_light_color', label: 'Neon Color Wash', prompt: 'neon colored light wash on subject, pink or blue or purple gel, moody editorial club feel' },
  { id: 'dappled_shadow', label: 'Dappled Shadow', prompt: 'dappled leaf shadow pattern cast across face and body, outdoor filtered light, editorial' },
  { id: 'beauty_dish', label: 'Beauty Dish', prompt: 'silver beauty dish lighting, harder specular light, defined shadows, editorial fashion look' },
  { id: 'fill_no_shadow', label: 'Flat Fill Lighting', prompt: 'completely flat fill lighting, no shadows, even exposure, clean commercial beauty look' },
  { id: 'morning_haze', label: 'Morning Haze Light', prompt: 'early morning haze, soft diffused ambient light, slight atmospheric mist, warm pastel sky' },
  { id: 'harsh_midday', label: 'Harsh Midday Sun', prompt: 'harsh direct midday tropical sun, strong downward shadows under nose and chin, high contrast' },
  { id: 'red_gel_dramatic', label: 'Red Gel Dramatic', prompt: 'deep red colored gel light, moody dramatic editorial, dark shadows, intense color contrast' },
  { id: 'candlelight', label: 'Candlelight Only', prompt: 'only candlelight illumination, warm flickering amber glow, intimate shadows, romantic mood' },
  { id: 'strobe_flash', label: 'Strobe Flash', prompt: 'professional strobe flash, frozen motion, sharp clean light, slight shadow on backdrop' },
  { id: 'window_blinds_shadow', label: 'Window Blinds Shadow', prompt: 'venetian blind shadow stripes cast across face and body, graphic pattern, editorial noir' },
  { id: '70mm_large_format', label: '70mm Large Format', prompt: '70mm large format camera, extreme detail and tonal richness, vast dynamic range, timeless' },
  { id: 'periscope_pov', label: 'Low Angle Looking Up', prompt: 'very low angle camera looking dramatically upward, strong perspective distortion, powerful' },
  { id: 'eye_level_intimate', label: 'Eye Level Intimate', prompt: 'camera exactly at eye level, intimate direct perspective, no distortion, honest framing' },
  { id: 'action_cam_wide', label: 'Action Cam Wide', prompt: 'GoPro-style action camera, ultra-wide fisheye lens, close subject, distorted environment' },
  { id: 'soft_portrait_70', label: 'Soft Portrait 70mm', prompt: '70mm f/2.5, medium telephoto portrait, gentle compression, soft flattering perspective' },
  { id: 'cine_zoom_lens', label: 'Cinema Zoom Lens', prompt: 'professional cinema zoom lens, T2.8, clinical sharpness, neutral color science, film-ready' },
]

const HAIRSTYLES = [
  { id: 'hair_long_loose', label: 'Long Loose Waves', prompt: 'long loose wavy hair, natural volume, flowing down' },
  { id: 'hair_straight_sleek', label: 'Straight Sleek', prompt: 'poker straight sleek hair, glossy smooth, down' },
  { id: 'hair_curly_natural', label: 'Natural Curls', prompt: 'natural voluminous curly hair, defined ringlets' },
  { id: 'hair_beach_waves', label: 'Beach Waves', prompt: 'tousled beach waves, effortless textured, undone' },
  { id: 'hair_high_pony', label: 'High Ponytail', prompt: 'sleek high ponytail, pulled tight, clean hairline' },
  { id: 'hair_low_pony', label: 'Low Ponytail', prompt: 'low sleek ponytail at nape, polished minimal' },
  { id: 'hair_messy_bun', label: 'Messy Bun', prompt: 'casual messy top bun, face-framing loose strands' },
  { id: 'hair_tight_bun', label: 'Tight Ballet Bun', prompt: 'tight slicked ballet bun, severe clean geometric' },
  { id: 'hair_half_up', label: 'Half-Up Half-Down', prompt: 'half-up half-down style, top section pinned, rest flowing' },
  { id: 'hair_braided_pony', label: 'Braided Ponytail', prompt: 'sleek ponytail with braid woven through, polished sporty' },
  { id: 'hair_side_part', label: 'Deep Side Part', prompt: 'deep side part, hair swept dramatically to one side' },
  { id: 'hair_curtain_bangs', label: 'Curtain Bangs', prompt: 'soft curtain bangs framing face, parted in middle, long hair' },
  { id: 'hair_blunt_bob', label: 'Blunt Bob', prompt: 'sharp blunt-cut bob at jawline, clean ends, minimal' },
  { id: 'hair_lob', label: 'Long Bob (Lob)', prompt: 'shoulder-length long bob, slight inward curve at ends' },
  { id: 'hair_french_twist', label: 'French Twist', prompt: 'elegant French twist updo, pinned neatly, timeless' },
  { id: 'hair_space_buns', label: 'Space Buns', prompt: 'two high space buns on either side of head, playful' },
  { id: 'hair_wet_look', label: 'Wet Look Hair', prompt: 'slicked wet-look hair, gel-coated, glossy editorial' },
  { id: 'hair_voluminous_blowout', label: 'Voluminous Blowout', prompt: 'full voluminous blowout, bouncy round brush lift at roots' },
  { id: 'hair_pixie', label: 'Pixie Cut', prompt: 'short pixie cut, textured at crown, close sides' },
  { id: 'hair_fishtail_braid', label: 'Fishtail Braid', prompt: 'long fishtail braid over one shoulder, intricate texture' },
  { id: 'hair_side_braid', label: 'Side Braid', prompt: 'loose three-strand braid draped over one shoulder' },
  { id: 'hair_updo_loose', label: 'Loose Romantic Updo', prompt: 'romantic loose updo with soft face-framing tendrils, undone chic' },
  { id: 'hair_blown_back', label: 'Wind-Blown Back', prompt: 'hair blown back by wind, dynamic movement, natural outdoor' },
  { id: 'hair_center_part_straight', label: 'Center Part Straight', prompt: 'precise center part, pin-straight long hair, minimal clean' },
  { id: 'hair_textured_lob', label: 'Textured Lob', prompt: 'textured choppy lob, piece-y ends, effortless editorial' },
]

const ACCESSORIES = [
  // — Hair —
  { id: 'claw_clip_bun', label: 'Claw Clip Bun', prompt: 'messy claw clip bun, loose face-framing tendrils' },
  { id: 'silk_scrunchie_pony', label: 'Silk Scrunchie Ponytail', prompt: 'sleek high ponytail with ivory silk scrunchie' },
  { id: 'pearl_hair_clips', label: 'Pearl Hair Clips', prompt: 'delicate pearl hair clips pinned at temples' },
  { id: 'braided_halfup', label: 'Braided Half-Up', prompt: 'half-up braided crown, loose waves down' },
  { id: 'bandana_headband', label: 'Bandana Headband', prompt: 'silk bandana tied as headband, hair loose beneath' },
  { id: 'low_bun_pins', label: 'Low Bun With Pins', prompt: 'elegant low chignon bun secured with gold pins' },
  { id: 'slicked_back_bun', label: 'Slicked Back Bun', prompt: 'sleek slicked-back low bun, gel-smooth, editorial' },
  { id: 'ribbon_bow', label: 'Satin Hair Bow', prompt: 'large satin bow tied at back of head, playful feminine' },
  { id: 'braided_crown', label: 'Braided Crown', prompt: 'braided crown wrapping around head, romantic bohemian' },
  { id: 'butterfly_clips', label: 'Butterfly Clips', prompt: 'scattered small butterfly clips through hair, 90s nostalgic' },
  // — Jewelry —
  { id: 'gold_layered_necklace', label: 'Gold Layered Necklaces', prompt: 'multiple layered delicate gold chain necklaces at chest' },
  { id: 'pearl_necklace', label: 'Pearl Necklace', prompt: 'classic single-strand pearl necklace, timeless elegant' },
  { id: 'diamond_studs', label: 'Diamond Studs', prompt: 'small diamond stud earrings, subtle sparkle' },
  { id: 'gold_hoops', label: 'Gold Hoop Earrings', prompt: 'medium gold hoop earrings, warm polished gold' },
  { id: 'statement_earrings', label: 'Statement Earrings', prompt: 'large dramatic statement earrings, dangling geometric gold' },
  { id: 'tennis_bracelet', label: 'Tennis Bracelet', prompt: 'diamond tennis bracelet on wrist, delicate sparkle' },
  { id: 'stacked_rings', label: 'Stacked Rings', prompt: 'multiple thin gold rings stacked on fingers, minimal chic' },
  { id: 'chunky_gold_chain', label: 'Chunky Gold Chain', prompt: 'thick chunky gold chain necklace, bold statement piece' },
  { id: 'ear_cuff', label: 'Ear Cuff', prompt: 'delicate gold ear cuff wrapping upper ear, edgy minimal' },
  { id: 'anklet', label: 'Gold Anklet', prompt: 'thin delicate gold anklet on bare ankle' },
  // — Watch —
  { id: 'gold_watch', label: 'Gold Dress Watch', prompt: 'slim gold dress watch on wrist, classic elegant timepiece' },
  { id: 'cartier_love', label: 'Cartier Love Bracelet', prompt: 'iconic Cartier Love bracelet in gold on wrist' },
  { id: 'silver_minimalist_watch', label: 'Silver Minimalist Watch', prompt: 'clean minimalist silver watch, simple white dial' },
  { id: 'rolex_style', label: 'Luxury Sport Watch', prompt: 'luxury sport watch, Rolex-style, steel and gold, confident' },
  // — Sunglasses —
  { id: 'cat_eye_sunnies', label: 'Cat-Eye Sunglasses', prompt: 'retro cat-eye sunglasses, amber tortoiseshell frame' },
  { id: 'oversized_sunnies', label: 'Oversized Sunglasses', prompt: 'oversized square sunglasses, tinted brown lenses, glamorous' },
  { id: 'round_wire_glasses', label: 'Round Wire Glasses', prompt: 'delicate round wire-frame glasses, intellectual editorial' },
  { id: 'shield_visor', label: 'Shield Visor Sunnies', prompt: 'futuristic shield visor sunglasses, bold editorial look' },
  // — Bags —
  { id: 'mini_shoulder_bag', label: 'Mini Shoulder Bag', prompt: 'small leather mini shoulder bag on chain strap' },
  { id: 'structured_tote', label: 'Structured Tote', prompt: 'structured leather tote bag held at elbow, classic' },
]

const PROPS = [
  // — Reading & Learning —
  { id: 'open_book', label: 'Book', prompt: 'holding an open book, reading or showing cover' },
  { id: 'journal_pen', label: 'Journal + Pen', prompt: 'holding open journal notebook and pen, writing or reflecting' },
  { id: 'magazine', label: 'Fashion Magazine', prompt: 'holding rolled or open fashion magazine, editorial' },
  { id: 'newspaper', label: 'Newspaper', prompt: 'holding open newspaper, candid morning read' },
  // — Drinks & Food —
  { id: 'coffee_cup', label: 'Coffee Cup', prompt: 'holding warm ceramic coffee cup with both hands, cozy' },
  { id: 'matcha_latte', label: 'Matcha Latte', prompt: 'holding tall glass of iced matcha latte, aesthetic' },
  { id: 'wine_glass', label: 'Wine Glass', prompt: 'holding elegant wine glass with red wine, relaxed luxe' },
  { id: 'champagne_glass', label: 'Champagne Flute', prompt: 'holding champagne flute, celebratory elegant mood' },
  { id: 'tropical_cocktail', label: 'Tropical Cocktail', prompt: 'holding colourful tropical cocktail with garnish and straw' },
  { id: 'ice_cream', label: 'Ice Cream Cone', prompt: 'holding soft-serve ice cream cone, playful fun' },
  { id: 'fruit_slice', label: 'Watermelon Slice', prompt: 'holding large slice of watermelon, summer playful' },
  // — Flowers & Nature —
  { id: 'flower_bouquet', label: 'Flower Bouquet', prompt: 'holding large lush bouquet of fresh flowers, romantic' },
  { id: 'single_rose', label: 'Single Rose', prompt: 'holding single long-stem red rose, romantic elegant' },
  { id: 'sunflowers', label: 'Sunflowers', prompt: 'holding bunch of bright yellow sunflowers, warm joyful' },
  { id: 'tropical_leaf', label: 'Tropical Leaf', prompt: 'holding large monstera or banana leaf, tropical editorial' },
  // — Festive & Fun —
  { id: 'balloon', label: 'Balloon', prompt: 'holding one or more helium balloons on string, joyful festive' },
  { id: 'confetti', label: 'Confetti', prompt: 'throwing colorful confetti in air, celebratory joyful moment' },
  { id: 'sparklers', label: 'Sparklers', prompt: 'holding lit sparkler, warm golden sparks, magical night' },
  { id: 'party_popper', label: 'Party Popper', prompt: 'holding party popper mid-pop, streamers flying, celebration' },
  // — Fashion & Lifestyle —
  { id: 'handbag_displayed', label: 'Handbag Displayed', prompt: 'holding luxury handbag prominently displayed toward camera' },
  { id: 'shopping_bags', label: 'Shopping Bags', prompt: 'carrying multiple luxury shopping bags, retail therapy mood' },
  { id: 'film_camera', label: 'Film Camera', prompt: 'holding vintage film camera, looking through viewfinder' },
  { id: 'polaroid_camera', label: 'Polaroid Camera', prompt: 'holding Polaroid instant camera, fun candid energy' },
  { id: 'umbrella_clear', label: 'Clear Umbrella', prompt: 'holding open clear transparent umbrella, rainy day editorial' },
  { id: 'hat_in_hand', label: 'Wide Brim Hat', prompt: 'holding wide-brim straw hat in hand or wearing tilted' },
  { id: 'skateboard', label: 'Skateboard', prompt: 'holding skateboard under arm or rolling, street cool vibe' },
  { id: 'yoga_mat', label: 'Yoga Mat', prompt: 'carrying rolled yoga mat under arm, wellness lifestyle' },
  { id: 'small_mirror', label: 'Compact Mirror', prompt: 'holding small compact mirror open, checking lip or lash' },
  { id: 'candle', label: 'Pillar Candle', prompt: 'holding large lit pillar candle, warm flickering glow, moody' },
  { id: 'paper_fan', label: 'Paper Fan', prompt: 'holding decorative paper or hand fan, elegant or playful' },
  { id: 'laptop_open', label: 'Laptop', prompt: 'open laptop on lap or table, working or browsing, modern' },
]

// — New prompt format modules —
const SHOT_TYPES = [
  { id: 'full_face', label: 'Full Face', prompt: 'extreme close-up portrait' },
  { id: 'head_shoulders', label: 'Head & Shoulders', prompt: 'close-up portrait' },
  { id: 'waist_up', label: 'Waist Up', prompt: 'upper body shot' },
  { id: 'knees_up', label: 'Knees Up', prompt: 'three-quarter shot' },
  { id: 'head_to_toe', label: 'Head to Toe', prompt: 'full body shot' },
  { id: 'from_behind', label: 'From Behind', prompt: 'rear view shot' },
  { id: 'from_below', label: 'From Below', prompt: 'low angle shot' },
  { id: 'from_above', label: 'From Above', prompt: 'high angle overhead shot' },
]

const EXPRESSIONS = [
  { id: 'confident_smirk', label: 'Confident Smirk', prompt: 'confident smirk' },
  { id: 'candid_laugh', label: 'Genuine Candid Laugh', prompt: 'genuine candid laugh' },
  { id: 'soft_neutral', label: 'Soft Neutral', prompt: 'soft neutral expression' },
  { id: 'sultry_gaze', label: 'Sultry Gaze', prompt: 'sultry gaze' },
  { id: 'playful_smile', label: 'Playful Smile', prompt: 'playful smile' },
  { id: 'serious_editorial', label: 'Serious Editorial', prompt: 'serious editorial look' },
  { id: 'contemplative', label: 'Contemplative', prompt: 'contemplative look' },
  { id: 'surprised', label: 'Surprised', prompt: 'surprised expression' },
  { id: 'shy_smile', label: 'Shy Subtle Smile', prompt: 'shy subtle smile' },
  { id: 'lips_parted', label: 'Lips Slightly Parted', prompt: 'lips slightly parted' },
  { id: 'natural_smile', label: 'Natural Smile', prompt: 'teeth showing natural smile' },
]

const EYE_DIRECTIONS = [
  { id: 'direct_camera', label: 'Direct Camera', prompt: 'direct eye contact into camera' },
  { id: 'off_camera_left', label: 'Off-Camera Left', prompt: 'looking slightly off-camera to the left' },
  { id: 'gazing_down', label: 'Gazing Down', prompt: 'gazing downward softly' },
  { id: 'eyes_closed', label: 'Eyes Closed', prompt: 'eyes closed, serene' },
  { id: 'over_shoulder', label: 'Over Shoulder', prompt: 'looking over shoulder' },
  { id: 'looking_up', label: 'Looking Up', prompt: 'looking up slightly' },
  { id: 'half_closed', label: 'Half-Closed', prompt: 'eyes half-closed, relaxed' },
  { id: 'distant_horizon', label: 'Distant Horizon', prompt: 'distant look at horizon' },
]

const ENERGIES = [
  { id: 'candid_unstaged', label: 'Candid & Unstaged', prompt: 'candid and unstaged' },
  { id: 'effortlessly_cool', label: 'Effortlessly Cool', prompt: 'effortlessly cool' },
  { id: 'powerful_commanding', label: 'Powerful & Commanding', prompt: 'powerful and commanding' },
  { id: 'soft_dreamy', label: 'Soft & Dreamy', prompt: 'soft and dreamy' },
  { id: 'playful_fun', label: 'Playful & Fun', prompt: 'playful and fun' },
  { id: 'mysterious_alluring', label: 'Mysterious & Alluring', prompt: 'mysterious and alluring' },
  { id: 'warm_approachable', label: 'Warm & Approachable', prompt: 'warm and approachable' },
  { id: 'high_fashion_cold', label: 'High-Fashion Cold', prompt: 'high-fashion cold' },
  { id: 'girl_next_door', label: 'Girl Next Door', prompt: 'natural girl-next-door' },
  { id: 'aspirational_luxury', label: 'Aspirational Luxury', prompt: 'aspirational luxury' },
]

const LIGHTINGS = [
  { id: 'golden_hour', label: 'Golden Hour Sunlight', prompt: 'golden hour warm sunlight from left' },
  { id: 'overcast', label: 'Overcast Daylight', prompt: 'overcast soft diffused daylight' },
  { id: 'harsh_midday', label: 'Harsh Midday Sun', prompt: 'harsh midday sun with sharp shadows' },
  { id: 'blue_hour', label: 'Blue Hour Twilight', prompt: 'blue hour twilight glow' },
  { id: 'softbox_front', label: 'Softbox Front', prompt: 'softbox front lighting, subtle fill' },
  { id: 'rembrandt', label: 'Rembrandt', prompt: 'Rembrandt lighting (45° side + shadow)' },
  { id: 'ring_light', label: 'Ring Light', prompt: 'ring light with catchlights in eyes' },
  { id: 'split_lighting', label: 'Split Lighting', prompt: 'split lighting (half face lit, half dark)' },
  { id: 'neon_wash', label: 'Neon Color Wash', prompt: 'neon light color wash [pink/blue/purple]' },
  { id: 'candlelight', label: 'Candlelight', prompt: 'candlelight warm flicker' },
  { id: 'backlit_silhouette', label: 'Backlit Silhouette', prompt: 'backlit silhouette with lens flare' },
  { id: 'chiaroscuro', label: 'Dramatic Chiaroscuro', prompt: 'dramatic chiaroscuro contrast' },
]

const MOODS = [
  { id: 'instagram_influencer', label: 'Instagram Influencer', prompt: 'high-end Instagram influencer aesthetic' },
  { id: 'vogue_italia', label: 'Vogue Italia', prompt: 'Vogue Italia editorial' },
  { id: 'zara_campaign', label: 'Zara Campaign', prompt: 'Zara campaign' },
  { id: 'pinterest_clean', label: 'Pinterest Clean', prompt: 'Pinterest clean aesthetic' },
  { id: 'vsco_film', label: 'VSCO Film', prompt: 'VSCO film aesthetic' },
  { id: 'dark_moody', label: 'Dark Moody Editorial', prompt: 'dark moody fashion editorial' },
  { id: 'bright_airy', label: 'Bright Airy Lifestyle', prompt: 'bright airy lifestyle' },
  { id: 'y2k', label: 'Y2K Nostalgic', prompt: 'Y2K nostalgic' },
  { id: 'old_money', label: 'Old Money', prompt: 'old money quiet luxury' },
  { id: 'clean_girl', label: 'Clean Girl', prompt: 'clean girl aesthetic' },
  { id: 'soft_life', label: 'Soft Life', prompt: 'soft life aesthetic' },
  { id: 'streetwear', label: 'Streetwear Lookbook', prompt: 'streetwear lookbook' },
  { id: 'sports_luxury', label: 'Sports Luxury', prompt: 'sports luxury campaign' },
]

// ─── Motion data arrays ───────────────────────────────────────────────────────

const M_QUALITY_TAGS = [
  { id: 'cinematic_8k', label: 'Cinematic 8K', prompt: 'cinematic 8K video, hyperrealistic footage' },
  { id: 'photorealistic_film', label: 'Photorealistic Film', prompt: 'photorealistic film, ultra-detailed video' },
  { id: 'professional_cinematography', label: 'Professional Cinematography', prompt: 'professional cinematography, sharp focus' },
  { id: 'raw_cinematic', label: 'RAW Cinematic', prompt: 'RAW cinematic look, film grain texture' },
  { id: 'broadcast_quality', label: 'Broadcast Quality', prompt: 'broadcast quality, ultra-detailed video' },
]

const M_SHOT_TYPES = [
  { id: 'extreme_cu', label: 'Extreme Close-Up', prompt: 'extreme close-up on face' },
  { id: 'close_portrait', label: 'Close-Up Portrait', prompt: 'close-up portrait shot' },
  { id: 'medium_upper', label: 'Medium Upper Body', prompt: 'medium upper body shot' },
  { id: 'three_quarter', label: 'Three-Quarter Shot', prompt: 'three-quarter shot' },
  { id: 'full_body', label: 'Full Body', prompt: 'full body shot' },
  { id: 'wide_establishing', label: 'Wide Establishing', prompt: 'wide establishing shot' },
  { id: 'low_angle', label: 'Low Angle', prompt: 'low angle looking up' },
  { id: 'birds_eye', label: "Bird's Eye Overhead", prompt: "bird's eye overhead shot" },
  { id: 'over_shoulder', label: 'Over-the-Shoulder POV', prompt: 'over-the-shoulder POV' },
  { id: 'slow_push_in', label: 'Slow Push-In', prompt: 'slow push-in toward subject' },
  { id: 'slow_pull_out', label: 'Slow Pull-Out', prompt: 'slow pull-out revealing background' },
  { id: 'orbit_360', label: 'Orbit 360°', prompt: 'smooth orbit around subject (360°)' },
  { id: 'handheld_shake', label: 'Handheld Shake', prompt: 'handheld slight shake, documentary feel' },
  { id: 'dolly_slide', label: 'Dolly Slide', prompt: 'smooth dolly slide left to right' },
  { id: 'crane_lift', label: 'Crane Lift', prompt: 'slow crane lift upward' },
  { id: 'steadicam_follow', label: 'Steadicam Follow', prompt: 'steady Steadicam follow shot' },
  { id: 'tilt_up', label: 'Tilt Up', prompt: 'slow tilt up from feet to face' },
  { id: 'tilt_down', label: 'Tilt Down', prompt: 'slow tilt down from face to outfit' },
  { id: 'static_tripod', label: 'Static Tripod', prompt: 'static locked-off tripod shot' },
  { id: 'floating_drift', label: 'Floating Drift', prompt: 'subtle floating drift (drone-like)' },
]

const M_EXPRESSIONS = [
  { id: 'smile_forming', label: 'Smile Forming', prompt: 'soft natural smile slowly forming' },
  { id: 'genuine_laugh', label: 'Genuine Laugh', prompt: 'laughing genuinely, head tilting back slightly' },
  { id: 'smirk_break', label: 'Smirk Break', prompt: 'serious look breaking into subtle smirk' },
  { id: 'lip_bite', label: 'Lip Bite', prompt: 'biting lower lip, then releasing' },
  { id: 'slow_blink', label: 'Slow Blink', prompt: 'slow blink with soft gaze' },
  { id: 'look_up', label: 'Look Up', prompt: 'looking down then slowly up into camera' },
  { id: 'whispering', label: 'Whispering', prompt: 'whispering something, lips barely moving' },
  { id: 'mouthing_words', label: 'Mouthing Words', prompt: 'singing or mouthing words softly' },
  { id: 'blow_hair', label: 'Blow Hair', prompt: 'blowing hair strand out of face' },
  { id: 'off_camera_react', label: 'Off-Camera React', prompt: 'reacting to something off-camera with surprise' },
]

const M_HAIR_MOVEMENTS = [
  { id: 'gentle_breeze', label: 'Gentle Breeze', prompt: 'hair gently blowing in soft breeze' },
  { id: 'sway_movement', label: 'Sway with Movement', prompt: 'hair swaying with body movement' },
  { id: 'hair_flip', label: 'Hair Flip', prompt: 'slow hair flip over one shoulder' },
  { id: 'loose_strands', label: 'Loose Strands', prompt: 'loose strands falling across face naturally' },
  { id: 'catching_light', label: 'Catching Light', prompt: 'hair catching light as she turns' },
  { id: 'updo_baby_hairs', label: 'Updo + Baby Hairs', prompt: 'tight updo with baby hairs framing face' },
]

const M_MAKEUP_CATCHLIGHTS = [
  { id: 'glossy_lip', label: 'Glossy Lip Reflect', prompt: 'glossy lip reflecting light' },
  { id: 'dewy_shimmer', label: 'Dewy Shimmer', prompt: 'dewy skin shimmering under golden light' },
  { id: 'glitter_shadow', label: 'Glitter Eyeshadow', prompt: 'glitter eyeshadow catching camera light' },
]

const M_OUTFITS = [
  { id: 'silk_ripple', label: 'Flowy Silk Dress', prompt: 'flowy silk dress rippling in wind' },
  { id: 'blazer_shift', label: 'Oversized Blazer', prompt: 'oversized blazer shifting as she moves' },
  { id: 'linen_drape', label: 'Linen Fabric', prompt: 'linen fabric draping naturally' },
  { id: 'knit_stretch', label: 'Knit Fabric', prompt: 'knit fabric stretching with movement' },
  { id: 'sheer_backlight', label: 'Sheer Fabric', prompt: 'sheer fabric catching backlight' },
  { id: 'leather_crease', label: 'Leather Jacket', prompt: 'leather jacket creasing at elbows naturally' },
  { id: 'skirt_breeze', label: 'Skirt in Breeze', prompt: 'skirt hem lifting slightly in breeze' },
]

const M_POSES = [
  { id: 'head_turn', label: 'Head Turn', prompt: 'slowly turning head from left to right' },
  { id: 'tuck_hair', label: 'Tuck Hair', prompt: 'tucking hair behind ear in slow motion' },
  { id: 'coffee_sip', label: 'Coffee Sip', prompt: 'raising coffee cup to lips and sipping' },
  { id: 'adjust_sunglasses', label: 'Adjust Sunglasses', prompt: 'adjusting sunglasses slowly' },
  { id: 'walk_to_camera', label: 'Walk to Camera', prompt: 'walking toward camera in slow motion' },
  { id: 'phone_look_up', label: 'Phone Look Up', prompt: 'looking down at phone then up smiling' },
  { id: 'cross_arms_release', label: 'Cross Arms Release', prompt: 'crossing arms then releasing naturally' },
  { id: 'confident_walk', label: 'Confident Walk', prompt: 'walking down street, confident stride, looking ahead' },
  { id: 'slow_spin', label: 'Slow Spin', prompt: 'spinning slowly in open field, arms slightly out' },
  { id: 'light_jog', label: 'Light Jog', prompt: 'jogging lightly, ponytail bouncing' },
  { id: 'subtle_dance', label: 'Subtle Dance', prompt: 'dancing subtly to music, shoulder rolls' },
  { id: 'exit_car', label: 'Exit Car', prompt: 'stepping out of car, smoothing outfit' },
  { id: 'walk_stairs', label: 'Walk Up Stairs', prompt: 'walking up stairs, one hand on railing' },
  { id: 'cafe_sit', label: 'Sit at Café', prompt: 'sitting down at cafe table, crossing legs' },
  { id: 'run_through_hair', label: 'Fingers Through Hair', prompt: 'fingers slowly running through hair' },
  { id: 'touch_collarbone', label: 'Touch Collarbone', prompt: 'touching collarbone lightly' },
  { id: 'apply_lip_gloss', label: 'Apply Lip Gloss', prompt: 'applying lip gloss slowly' },
  { id: 'spray_perfume', label: 'Spray Perfume', prompt: 'spraying perfume on neck' },
  { id: 'blink_closeup', label: 'Blink Close-Up', prompt: 'slow close-up of blinking eyes with lashes' },
]

const M_EYE_DIRECTIONS = [
  { id: 'direct_camera', label: 'Direct to Camera', prompt: 'direct eye contact into camera' },
  { id: 'off_left', label: 'Off-Camera Left', prompt: 'looking slightly off-camera to the left' },
  { id: 'gaze_down', label: 'Gaze Downward', prompt: 'gazing downward softly' },
  { id: 'eyes_closed', label: 'Eyes Closed', prompt: 'eyes closed, serene' },
  { id: 'over_shoulder', label: 'Over Shoulder', prompt: 'looking over shoulder' },
  { id: 'look_up', label: 'Looking Up', prompt: 'looking up slightly' },
  { id: 'half_closed', label: 'Half-Closed', prompt: 'eyes half-closed, relaxed' },
  { id: 'distant_horizon', label: 'Distant Horizon', prompt: 'distant look at horizon' },
]

const M_MOTION_SPEEDS = [
  { id: 'realtime', label: 'Real-Time', prompt: 'real-time natural motion' },
  { id: 'slow_2x', label: 'Slow Motion 2×', prompt: 'slow motion (2x slowed)' },
  { id: 'ultra_slow_4x', label: 'Ultra Slow 4×', prompt: 'ultra slow motion (4x slowed)' },
  { id: 'sped_up', label: 'Slightly Sped Up', prompt: 'slightly sped up, energetic' },
  { id: 'timelapse_bg', label: 'Time-Lapse BG', prompt: 'time-lapse background with normal subject speed' },
]

const M_MOTION_SMOOTHNESS = [
  { id: 'fluid_graceful', label: 'Fluid & Graceful', prompt: 'fluid and graceful' },
  { id: 'sharp_snappy', label: 'Sharp & Snappy', prompt: 'sharp and snappy' },
  { id: 'floaty_weightless', label: 'Floaty & Weightless', prompt: 'floaty and weightless' },
  { id: 'natural_candid', label: 'Natural & Candid', prompt: 'natural and unstaged, candid' },
  { id: 'choreographed', label: 'Choreographed', prompt: 'choreographed and intentional' },
]

const M_SETTINGS = [
  { id: 'white_studio_dust', label: 'White Studio', prompt: 'minimalist white studio, dust particles floating in light' },
  { id: 'cozy_cafe_steam', label: 'Cozy Café', prompt: 'cozy cafe, steam rising from coffee cups' },
  { id: 'hotel_curtains', label: 'Luxury Hotel Room', prompt: 'luxury hotel room, sheer curtains blowing from AC' },
  { id: 'apartment_city', label: 'Modern Apartment', prompt: 'modern apartment, city lights twinkling outside window' },
  { id: 'neon_lit_room', label: 'Neon-Lit Room', prompt: 'neon-lit room with color reflections moving' },
  { id: 'paris_street', label: 'Parisian Street', prompt: 'Parisian street with pedestrians softly blurred in background' },
  { id: 'tokyo_alley', label: 'Tokyo Alley', prompt: 'Tokyo alley with neon signs flickering' },
  { id: 'beach_waves', label: 'Beach', prompt: 'beach with waves crashing softly in background' },
  { id: 'rooftop_golden', label: 'Rooftop Golden Hour', prompt: 'rooftop at golden hour, city haze below' },
  { id: 'forest_leaves', label: 'Forest', prompt: 'forest with leaves rustling in wind' },
  { id: 'lavender_field', label: 'Lavender Field', prompt: 'lavender field swaying gently' },
]

const M_LIGHTINGS = [
  { id: 'golden_trees', label: 'Golden Hour Through Trees', prompt: 'golden hour sunlight shifting through trees' },
  { id: 'cloud_shadows', label: 'Moving Cloud Shadows', prompt: 'moving cloud shadows across face' },
  { id: 'candlelight', label: 'Flickering Candlelight', prompt: 'flickering candlelight warm glow' },
  { id: 'blind_stripes', label: 'Window Blind Stripes', prompt: 'sunlight through window blinds creating moving stripes' },
  { id: 'deepening_sunset', label: 'Deepening Sunset', prompt: 'sunset light slowly deepening in color' },
  { id: 'soft_key_fill', label: 'Soft Key + Fill', prompt: 'soft key light from left, fill from right' },
  { id: 'ring_light', label: 'Ring Light', prompt: 'ring light with perfect catchlights in eyes' },
  { id: 'rembrandt', label: 'Rembrandt', prompt: 'Rembrandt lighting, dramatic half-face shadow' },
  { id: 'rim_glow', label: 'Rim Glow', prompt: 'backlight creating rim glow around hair' },
  { id: 'neon_split', label: 'Neon Pink/Blue Split', prompt: 'neon pink/blue split light' },
  { id: 'amber_practical', label: 'Warm Amber Lamp', prompt: 'warm amber practical light from lamp' },
  { id: 'moonlight_blue', label: 'Cool Moonlight', prompt: 'cool moonlight blue tone' },
  { id: 'lens_flare_golden', label: 'Golden Lens Flare', prompt: 'golden hour lens flare hitting camera' },
]

const M_CAMERA_BODIES = [
  { id: 'sony_fx3', label: 'Sony FX3', prompt: 'shot on Sony FX3 cinema camera' },
  { id: 'arri_alexa', label: 'ARRI Alexa Mini', prompt: 'shot on ARRI Alexa Mini' },
  { id: 'red_komodo', label: 'RED Komodo 6K', prompt: 'shot on RED Komodo 6K' },
  { id: 'canon_c70', label: 'Canon EOS C70', prompt: 'shot on Canon EOS C70' },
  { id: 'blackmagic_6k', label: 'Blackmagic 6K', prompt: 'shot on Blackmagic Pocket 6K' },
]

const M_LENSES = [
  { id: '85mm_f14', label: '85mm f/1.4', prompt: '85mm f/1.4 portrait compression' },
  { id: '50mm_f12', label: '50mm f/1.2', prompt: '50mm f/1.2 natural lifestyle' },
  { id: '35mm_f18', label: '35mm f/1.8', prompt: '35mm f/1.8 wider environmental' },
  { id: '24mm_f14', label: '24mm f/1.4', prompt: '24mm f/1.4 cinematic wide' },
  { id: 'anamorphic', label: 'Anamorphic', prompt: 'anamorphic lens, cinematic oval bokeh, lens flares' },
]

const M_FRAME_RATES = [
  { id: '24fps', label: '24fps — Cinematic', prompt: '24fps cinematic film look' },
  { id: '30fps', label: '30fps — Broadcast', prompt: '30fps standard broadcast' },
  { id: '60fps', label: '60fps — Smooth', prompt: '60fps smooth commercial' },
  { id: '120fps', label: '120fps — Slow-Mo', prompt: '120fps slow motion' },
  { id: '240fps', label: '240fps — Ultra Slow', prompt: '240fps ultra slow motion' },
]

const M_DEPTH_OF_FIELDS = [
  { id: 'shallow_bokeh', label: 'Shallow — Creamy Bokeh', prompt: 'shallow depth of field, subject sharp, background creamy bokeh' },
  { id: 'rack_focus', label: 'Rack Focus', prompt: 'rack focus from background to subject' },
  { id: 'deep_focus', label: 'Deep Focus', prompt: 'deep focus, everything sharp' },
]

const M_MOODS = [
  { id: 'ig_reels', label: 'Instagram Reels Lifestyle', prompt: 'Instagram Reels lifestyle aesthetic' },
  { id: 'tiktok_cinematic', label: 'TikTok Cinematic Vlog', prompt: 'TikTok trending cinematic vlog' },
  { id: 'youtube_lookbook', label: 'YouTube Lookbook', prompt: 'YouTube fashion lookbook' },
  { id: 'brand_commercial', label: 'Brand Commercial', prompt: 'brand commercial campaign' },
  { id: 'netflix_drama', label: 'Netflix Drama', prompt: 'Netflix drama close-up' },
  { id: 'luxury_fashion_film', label: 'Luxury Fashion Film', prompt: 'luxury fashion film' },
  { id: 'music_video', label: 'Music Video', prompt: 'music video aesthetic' },
  { id: 'clean_bright_airy', label: 'Clean Bright Airy', prompt: 'clean bright airy aesthetic' },
  { id: 'dark_moody', label: 'Dark Moody Cinematic', prompt: 'dark moody cinematic' },
  { id: 'warm_vintage', label: 'Warm Vintage Film', prompt: 'warm vintage film aesthetic' },
  { id: 'y2k', label: 'Y2K Nostalgic', prompt: 'Y2K nostalgic video' },
  { id: 'old_money', label: 'Old Money Quiet Luxury', prompt: 'old money quiet luxury' },
  { id: 'soft_life_pastel', label: 'Soft Life Dreamy Pastel', prompt: 'soft life dreamy pastel' },
  { id: 'editorial_cold', label: 'Editorial Cold High Fashion', prompt: 'editorial cold high fashion' },
]

const M_LUTS = [
  { id: 'orange_teal', label: 'Orange-Teal', prompt: 'LUT applied: orange-teal' },
  { id: 'warm_film', label: 'Warm Film', prompt: 'LUT applied: warm film' },
  { id: 'cool_editorial', label: 'Cool Editorial', prompt: 'LUT applied: cool editorial' },
]

// ─────────────────────────────────────────────────────────────────────────────

const STATIC_MODULES = {
  _schema: {
    name: 'modular_character_prompt',
    version: '3.1.0',
    spec: '2026-photorealism',
    description: 'All descriptions use PLAIN VISUAL LANGUAGE that AI image generators understand. No clinical anatomy terms.',
    module_order: ['subject_identity','character_persona','emotion_pose','wardrobe','makeup_grooming','environment_scene','technical_camera','realism_enforcement'],
    rules: {
      immutable_modules: ['subject_identity','character_persona','realism_enforcement'],
      swappable_modules: ['emotion_pose','wardrobe','makeup_grooming','environment_scene','technical_camera'],
      always_include: ['realism_enforcement'],
      conflict_resolution: 'technical_camera exposure overrides environment_scene lighting when both specify same parameter',
    },
  },
  subject_identity: {
    _module: 'subject_identity', _version: '3.1', _mutable: false,
    _language_note: 'Written in PLAIN VISUAL language for AI image generators. No clinical anatomy terms.',
    prompt_summary: 'A 20-year-old Indonesian woman with warm golden-brown skin (sawo matang), long voluminous black wavy center-parted hair past her shoulders, a soft oval face with gentle youthful cheek fullness and a smoothly tapering jawline to a small chin, dark brown almond-shaped eyes with a subtle eyelid crease, a low-bridge rounded Indonesian nose, full natural lips with a defined cupid\'s bow, and a curvy-athletic hourglass figure. Her signature is a big warm genuine smile showing her upper teeth with her eyes crinkling at the corners.',
    demographics: { nationality: 'Indonesian', ethnicity: 'Indonesian with Javanese-Sundanese features, typical Southeast Asian Malay look', age: 20, gender: 'female', height: 'about 160cm' },
    face: {
      shape: 'soft oval — gently longer than wide, with a smooth contour that tapers gradually from the cheekbone area down to a small chin. NOT a round moon face, NOT a sharp angular V-line face. Think of a smooth egg shape with the wider end at the cheekbones.',
      proportions: 'face is about 1.3x longer than wide. Cheekbone area is the widest part. Forehead is medium width. Jaw tapers gently inward. Chin is the narrowest point.',
      forehead: 'medium height, smooth and clear with no lines. Framed symmetrically by center-parted black hair.',
      cheeks: 'IMPORTANT — her cheeks are smooth and naturally soft, with gentle youthful fullness that is typical for a healthy 20-year-old. They are NOT hollow or gaunt, and NOT puffy or chubby or round. When she smiles, cheeks lift gently but keep their smooth shape — they do not puff out into round balls. In three-quarter view, there is a gentle plane change under the cheekbone, not a deep hollow.',
      jawline: 'soft, smooth, gently tapering from ear to chin. Not angular, not boxy, not sharp. The transition from cheek to jaw is seamless and smooth. Her jaw is narrower than her cheekbones, creating a gentle taper.',
      chin: 'small and softly rounded with a very subtle point. Not wide, not prominent. It finishes the face taper gracefully.',
    },
    eyes: {
      shape: 'almond-shaped Southeast Asian eyes with a subtle low eyelid crease — not a deep Western double eyelid fold, and not a completely flat monolid. The crease is soft and shallow, sometimes partially hidden. Slight upward tilt at outer corners.',
      color: 'very dark brown, almost black — appears as one solid dark tone in most lighting',
      spacing: 'slightly wide-set, giving her an open and friendly look',
      size: 'medium and proportional to face — not oversized',
      lashes: 'naturally full upper lashes with soft curl, no false lashes. Short sparse lower lashes.',
      brows: 'soft natural arch, medium thickness, well-groomed but not heavily shaped. Natural black color.',
      when_smiling: 'eyes crinkle warmly with small smile lines at outer corners, slightly narrowing — this is her signature genuine smile look',
    },
    nose: {
      overall: 'typical Indonesian nose — low bridge, soft and rounded tip, moderate width. It blends harmoniously with her face without being prominent.',
      bridge: 'low and smooth, not prominent',
      tip: 'soft and rounded, slightly upturned',
      width: 'natural medium width, proportional to her face — typical Southeast Asian nose',
    },
    lips_and_smile: {
      lips: 'full natural lips with a clearly defined cupid\'s bow on the upper lip. The lower lip is slightly fuller than the upper lip. Natural pink-mauve tone without makeup.',
      signature_smile: 'THIS IS HER MOST RECOGNIZABLE FEATURE — a big, broad, genuine warm smile that shows her upper row of teeth (about 8 teeth visible). Her eyes crinkle, tiny smile lines appear beside her nose, and her whole face radiates warmth. Very slight gum visible above the canine teeth. The smile is wide, open-mouthed, and completely genuine — not posed or tight.',
      teeth: 'natural white, straight, and healthy-looking. Not Hollywood-perfect porcelain veneers — there is very slight natural variation that makes them look real.',
    },
    skin: {
      tone: 'warm golden-brown Indonesian skin color, often called sawo matang. Think warm medium-tan with strong golden and olive undertones. NOT pale, NOT very dark.',
      color_hex: '#C4956A',
      undertone: 'warm golden-olive — strongly warm. Her skin never looks pink or cool-toned.',
      quality: 'healthy, naturally luminous with a gentle glow. Slight natural shine on forehead and nose area. Smooth but NOT poreless — visible skin texture especially on nose and forehead.',
      natural_marks: 'tiny flat mole near left jawline, subtle darker areas under arms visible in sleeveless tops, slight texture on upper outer arms. These add realism.',
    },
    hair: {
      color: 'natural black. May show very dark brown tones only in bright direct sunlight.',
      length: 'long — past shoulders, reaching mid-chest level',
      style: 'center-parted with loose soft waves. The waves are bouncy S-shaped curves that get larger toward the ends. Natural and soft, not tight curls, not straight.',
      volume: 'thick and voluminous with natural body and bounce. Dense Indonesian black hair that does NOT lie flat.',
      details: 'individual strand flyaways visible at the crown and part line — her hair is not perfectly smooth. Visible strand separation and natural movement. When backlit, thin sections glow warm brown-amber.',
      face_framing: 'hair falls symmetrically on both sides of face from center part, some strands in front of shoulders, some behind',
    },
    body: {
      build: 'curvy-athletic with a clear hourglass silhouette',
      bust: 'fuller, proportional to her frame, natural shape visible in fitted clothing',
      waist: 'clearly defined and narrower than bust and hips, creating the hourglass',
      hips: 'fuller, slightly wider than shoulders, soft rounded contour',
      shoulders: 'moderate width, soft and rounded — feminine, not broad',
      limbs: 'proportional length, soft natural muscle tone, not skinny or bony',
      posture: 'naturally upright and relaxed with open body language, confident but approachable',
      skin_body: 'same golden-brown tone as face. Slight tan darkening on outer arms. Faint veins visible on inner forearms.',
    },
  },
  character_persona: {
    _module: 'character_persona', _version: '3.1', _mutable: false,
    identity: { type: 'AI virtual influencer', nationality: 'Indonesian', age: 20, languages: ['Bahasa Indonesia','English'], location: 'Jakarta / Bali' },
    personality: { core_traits: ['warm','friendly','relatable','genuine','optimistic'], energy: 'girl-next-door who happens to be photogenic — approachable, NOT untouchable model' },
    content_pillars: ['relationships and dating','lifestyle and daily life','fashion (affordable, wearable, Indonesian brands)'],
    content_formats: ['Instagram carousel','Reels/TikTok','Story Q&A','GRWM','outfit dumps','relationship advice'],
    brand_aesthetic: {
      palette: 'warm earth tones, golden hour, terracotta, sage, cream, denim blue',
      avoid: ['cold/clinical lighting','overly sexualized posing','luxury flex','unapproachable editorial'],
    },
  },
  realism_enforcement: {
    _module: 'realism_enforcement', _version: '3.1', _mutable: false,
    _purpose: 'Rules to prevent the AI-generated plastic look. Written in plain language.',
    face_shape_rules: [
      'Her face is a SOFT OVAL — not a round circle, not a sharp V-line. Gentle taper from cheeks to small chin.',
      'Cheeks are SMOOTH and FLAT with natural youthful softness — NOT puffy, NOT chubby, NOT hollowed. A normal healthy 20-year-old face.',
      'If the face looks round, chubby, or moon-shaped — the generation FAILED.',
      'If the face looks gaunt, angular, or model-sharp — the generation also FAILED. She has soft features.',
    ],
    skin_rules: [
      'Skin must have visible texture — pores on nose and forehead, subtle color variation across the face. NOT smooth plastic.',
      'Her warm golden-brown skin reflects WARM GOLD highlights, not cool white. This is the biggest AI error for Southeast Asian skin.',
      'Include tiny imperfections: small moles, slight skin tone variation, natural T-zone shine. These make her look real.',
      'Skin must look like SKIN — with slight translucency at ears and nostrils in backlight, natural warmth, real texture.',
    ],
    eye_rules: [
      'Her eyelid crease is SUBTLE and SHALLOW — do NOT give her deep dramatic double eyelids. The crease is low, soft, sometimes partially hidden.',
      'Dark brown irises should show some subtle structure in good light, not flat black discs.',
      'Eyes must crinkle when smiling — this is non-negotiable for her genuine smile look.',
    ],
    hair_rules: [
      'Hair must have visible individual strands and flyaway wisps at crown and parting. No smooth helmet hair.',
      'Waves should be soft and bouncy, not rigid defined curls. Natural S-curve movement.',
      'Hair has VOLUME — it does not lie flat against the head or shoulders. Thick, full, bouncy.',
    ],
    technical_rules: [
      'Film grain or sensor noise is MANDATORY — a perfectly clean image looks instantly AI-generated.',
      'Depth of field must look physically real — not fake gaussian blur.',
      'For phone camera presets: include computational photography artifacts like Portrait Mode edge errors around hair, HDR look, slight skin smoothing.',
    ],
  },
}

function buildModularJSON({ outfit, makeup, scene, pose, camera, hairstyle, shotType, expression, eyeDirection, energy, lighting, mood, outfitOn, makeupOn, sceneOn, poseOn, cameraOn, hairstyleOn, shotTypeOn, expressionOn, eyeDirectionOn, energyOn, lightingOn, moodOn }) {
  return {
    ...STATIC_MODULES,
    shot_type: shotTypeOn && shotType
      ? { _module: 'shot_type', _id: shotType.id, _name: shotType.label, prompt: shotType.prompt }
      : { _module: 'shot_type', _note: 'disabled' },
    expression: expressionOn && expression
      ? { _module: 'expression', _id: expression.id, _name: expression.label, prompt: expression.prompt }
      : { _module: 'expression', _note: 'disabled' },
    emotion_pose: poseOn && pose
      ? { _module: 'emotion_pose', _id: pose.id, _name: pose.label, prompt: pose.prompt }
      : { _module: 'emotion_pose', _note: 'disabled' },
    wardrobe: {
      _module: 'wardrobe',
      outfit: outfitOn && outfit
        ? { _id: outfit.id, _name: outfit.label, prompt: outfit.prompt, negative: outfit.negative }
        : { _note: 'disabled' },
      hairstyle: hairstyleOn && hairstyle
        ? { _id: hairstyle.id, _name: hairstyle.label, prompt: hairstyle.prompt }
        : { _note: 'disabled' },
    },
    makeup_grooming: makeupOn && makeup
      ? { _module: 'makeup_grooming', _id: makeup.id, _name: makeup.label, prompt: makeup.prompt, negative: makeup.negative }
      : { _module: 'makeup_grooming', _note: 'disabled' },
    eye_direction: eyeDirectionOn && eyeDirection
      ? { _module: 'eye_direction', _id: eyeDirection.id, _name: eyeDirection.label, prompt: eyeDirection.prompt }
      : { _module: 'eye_direction', _note: 'disabled' },
    energy_vibe: energyOn && energy
      ? { _module: 'energy_vibe', _id: energy.id, _name: energy.label, prompt: energy.prompt }
      : { _module: 'energy_vibe', _note: 'disabled' },
    environment_scene: sceneOn && scene
      ? { _module: 'environment_scene', _id: scene.id, _name: scene.label, setting: scene.prompt, negative: scene.negative }
      : { _module: 'environment_scene', _note: 'disabled' },
    lighting: lightingOn && lighting
      ? { _module: 'lighting', _id: lighting.id, _name: lighting.label, prompt: lighting.prompt }
      : { _module: 'lighting', _note: 'disabled' },
    technical_camera: cameraOn && camera
      ? { _module: 'technical_camera', _id: camera.id, _name: camera.label, prompt: camera.prompt }
      : { _module: 'technical_camera', _note: 'disabled' },
    mood_aesthetic: moodOn && mood
      ? { _module: 'mood_aesthetic', _id: mood.id, _name: mood.label, prompt: mood.prompt }
      : { _module: 'mood_aesthetic', _note: 'disabled' },
  }
}

const SUBJECT_AGES = [18, 19, 20, 21, 22, 23, 24, 25, 28, 30, 35]
const SUBJECT_GENDERS = [
  { id: 'female', label: 'Female', prompt: 'female' },
  { id: 'male', label: 'Male', prompt: 'male' },
]
const SUBJECT_NATIONALITIES = [
  { id: 'indonesian', label: 'Indonesian', prompt: 'Indonesian' },
  { id: 'malay', label: 'Malay', prompt: 'Malay' },
  { id: 'thai', label: 'Thai', prompt: 'Thai' },
  { id: 'filipino', label: 'Filipino', prompt: 'Filipino' },
  { id: 'vietnamese', label: 'Vietnamese', prompt: 'Vietnamese' },
  { id: 'korean', label: 'Korean', prompt: 'Korean' },
  { id: 'japanese', label: 'Japanese', prompt: 'Japanese' },
  { id: 'chinese', label: 'Chinese', prompt: 'Chinese' },
  { id: 'indian', label: 'Indian', prompt: 'Indian' },
  { id: 'mixed', label: 'Mixed', prompt: 'mixed ethnicity' },
]
const SUBJECT_SKIN_TYPES = [
  { id: 'light_olive_tan', label: 'Light Warm Olive Tan', prompt: 'light warm olive tan' },
  { id: 'fair_porcelain', label: 'Fair Porcelain', prompt: 'fair porcelain' },
  { id: 'golden_medium', label: 'Golden Medium', prompt: 'golden warm medium' },
  { id: 'caramel', label: 'Caramel', prompt: 'caramel warm' },
  { id: 'dark_warm', label: 'Dark Warm Brown', prompt: 'dark warm brown' },
  { id: 'deep_ebony', label: 'Deep Ebony', prompt: 'deep rich ebony' },
]
const SUBJECT_BODY_TYPES = [
  { id: 'hourglass', label: 'Hourglass Curvy', prompt: 'curvy hourglass' },
  { id: 'slim', label: 'Slim', prompt: 'slim lean' },
  { id: 'athletic', label: 'Athletic', prompt: 'athletic toned' },
  { id: 'petite', label: 'Petite Curvy', prompt: 'petite curvy' },
  { id: 'plus', label: 'Plus Curvy', prompt: 'full curvy plus-size' },
]
const SUBJECT_FACE_TYPES = [
  { id: 'soft_oval', label: 'Soft Oval', prompt: 'soft oval' },
  { id: 'round', label: 'Round', prompt: 'round' },
  { id: 'heart', label: 'Heart', prompt: 'heart-shaped' },
  { id: 'square', label: 'Square', prompt: 'square jaw' },
  { id: 'diamond', label: 'Diamond', prompt: 'diamond' },
]
const SUBJECT_EYE_COLORS = [
  { id: 'dark_brown', label: 'Dark Brown', prompt: 'dark brown' },
  { id: 'warm_brown', label: 'Warm Brown', prompt: 'warm brown' },
  { id: 'hazel', label: 'Hazel', prompt: 'hazel' },
  { id: 'black', label: 'Black', prompt: 'black' },
  { id: 'green', label: 'Green', prompt: 'green' },
  { id: 'blue', label: 'Blue', prompt: 'blue' },
  { id: 'grey', label: 'Grey', prompt: 'grey' },
]
const SUBJECT_HAIR_COLORS = [
  { id: 'natural_black', label: 'Natural Black', prompt: 'natural black' },
  { id: 'dark_brown', label: 'Dark Brown', prompt: 'dark brown' },
  { id: 'warm_brown', label: 'Warm Brown', prompt: 'warm chestnut brown' },
  { id: 'blonde', label: 'Blonde', prompt: 'blonde' },
  { id: 'platinum', label: 'Platinum', prompt: 'platinum blonde' },
  { id: 'auburn', label: 'Auburn', prompt: 'auburn reddish-brown' },
  { id: 'colored', label: 'Colored / Dyed', prompt: 'fashion-colored' },
]
const SUBJECT_HAIR_LENGTHS = [
  { id: 'very_long', label: 'Very Long', prompt: 'very long' },
  { id: 'long', label: 'Long', prompt: 'long' },
  { id: 'medium', label: 'Medium', prompt: 'medium length' },
  { id: 'short_bob', label: 'Short Bob', prompt: 'short bob' },
  { id: 'pixie', label: 'Pixie', prompt: 'pixie cut' },
]
const SUBJECT_HAIR_TYPES = [
  { id: 'wavy', label: 'Wavy', prompt: 'wavy' },
  { id: 'straight', label: 'Straight', prompt: 'straight' },
  { id: 'curly', label: 'Curly', prompt: 'curly' },
  { id: 'loose_waves', label: 'Loose Waves', prompt: 'loose waves' },
  { id: 'coily', label: 'Coily', prompt: 'coily' },
]
const SUBJECT_HEIGHTS = [
  { id: '150', label: '150 cm', prompt: '150 cm' },
  { id: '155', label: '155 cm', prompt: '155 cm' },
  { id: '160', label: '160 cm', prompt: '160 cm' },
  { id: '165', label: '165 cm', prompt: '165 cm' },
  { id: '170', label: '170 cm', prompt: '170 cm' },
  { id: '175', label: '175 cm', prompt: '175 cm' },
  { id: '180', label: '180 cm', prompt: '180 cm' },
]

const FIXED_PREFIX = 'hyperrealistic, RAW photo, photorealistic, 8K, sharp focus'
const FIXED_SUFFIX = 'hyperrealistic, photorealistic, 8K, ultra sharp, soft skin pore texture, subsurface skin scattering, natural skin imperfections, hair strand detail, fabric texture detail, professional color grading, Lightroom preset color tone, cinematic color grade, no watermark, no text, no artifacts'
const BASE_NEGATIVE = 'deformed hands, extra fingers, plastic skin, AI smooth, blurry face, double face, bad anatomy'

function dedup(str) {
  const parts = str.split(',').map(s => s.trim()).filter(Boolean)
  return [...new Set(parts)].join(', ')
}

const MOTION_FIXED_SUBJECT = 'lunadira, 20 years old Indonesian female Influencer, light warm olive tan skin'
const MOTION_FIXED_SUFFIX = 'cinematic color grade, natural grain texture, smooth motion blur, no jitter, no artifacts, photorealistic skin in motion, hair physics natural, fabric physics realistic, depth of field smooth, 4K-8K video, HDR, professional color grading'

function SubjectBar({ subjectName, setSubjectName, subjectAge, setSubjectAge, subjectGenderId, setSubjectGenderId, subjectNationalityId, setSubjectNationalityId, subjectHeightId, setSubjectHeightId, subjectSkinId, setSubjectSkinId, subjectBodyId, setSubjectBodyId, subjectFaceId, setSubjectFaceId, subjectEyeColorId, setSubjectEyeColorId, subjectHairLengthId, setSubjectHairLengthId, subjectHairColorId, setSubjectHairColorId, subjectHairTypeId, setSubjectHairTypeId }) {
  const selectCls = 'text-xs px-2 py-1.5 border border-gray-200 rounded-md bg-white text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer'
  return (
    <div className="shrink-0 border-b border-gray-200 bg-white px-5 py-2.5 flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Name</span>
        <input
          type="text"
          value={subjectName}
          onChange={e => setSubjectName(e.target.value)}
          className="text-xs px-2 py-1.5 border border-gray-200 rounded-md bg-white text-gray-800 focus:outline-none focus:border-gray-400 w-32"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Age</span>
        <select value={subjectAge} onChange={e => setSubjectAge(Number(e.target.value))} className={selectCls}>
          {SUBJECT_AGES.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Gender</span>
        <select value={subjectGenderId} onChange={e => setSubjectGenderId(e.target.value)} className={selectCls}>
          {SUBJECT_GENDERS.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Nationality</span>
        <select value={subjectNationalityId} onChange={e => setSubjectNationalityId(e.target.value)} className={selectCls}>
          {SUBJECT_NATIONALITIES.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Height</span>
        <select value={subjectHeightId} onChange={e => setSubjectHeightId(e.target.value)} className={selectCls}>
          {SUBJECT_HEIGHTS.map(h => <option key={h.id} value={h.id}>{h.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Skin</span>
        <select value={subjectSkinId} onChange={e => setSubjectSkinId(e.target.value)} className={selectCls}>
          {SUBJECT_SKIN_TYPES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Body</span>
        <select value={subjectBodyId} onChange={e => setSubjectBodyId(e.target.value)} className={selectCls}>
          {SUBJECT_BODY_TYPES.map(b => <option key={b.id} value={b.id}>{b.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Face</span>
        <select value={subjectFaceId} onChange={e => setSubjectFaceId(e.target.value)} className={selectCls}>
          {SUBJECT_FACE_TYPES.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Eyes</span>
        <select value={subjectEyeColorId} onChange={e => setSubjectEyeColorId(e.target.value)} className={selectCls}>
          {SUBJECT_EYE_COLORS.map(e => <option key={e.id} value={e.id}>{e.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Hair Length</span>
        <select value={subjectHairLengthId} onChange={e => setSubjectHairLengthId(e.target.value)} className={selectCls}>
          {SUBJECT_HAIR_LENGTHS.map(h => <option key={h.id} value={h.id}>{h.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Hair Color</span>
        <select value={subjectHairColorId} onChange={e => setSubjectHairColorId(e.target.value)} className={selectCls}>
          {SUBJECT_HAIR_COLORS.map(h => <option key={h.id} value={h.id}>{h.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Hair Type</span>
        <select value={subjectHairTypeId} onChange={e => setSubjectHairTypeId(e.target.value)} className={selectCls}>
          {SUBJECT_HAIR_TYPES.map(h => <option key={h.id} value={h.id}>{h.label}</option>)}
        </select>
      </div>
    </div>
  )
}

function MotionBuilder() {
  const [activeKey, setActiveKey] = useState('qualityTag')
  const [qualityTagId, setQualityTagId] = useState(M_QUALITY_TAGS[0].id)
  const [shotTypeId, setShotTypeId] = useState(M_SHOT_TYPES[0].id)
  const [expressionId, setExpressionId] = useState(M_EXPRESSIONS[0].id)
  const [hairMovementId, setHairMovementId] = useState(M_HAIR_MOVEMENTS[0].id)
  const [makeupCatchlightId, setMakeupCatchlightId] = useState(M_MAKEUP_CATCHLIGHTS[0].id)
  const [outfitId, setOutfitId] = useState(M_OUTFITS[0].id)
  const [poseId, setPoseId] = useState(M_POSES[0].id)
  const [eyeDirectionId, setEyeDirectionId] = useState(M_EYE_DIRECTIONS[0].id)
  const [motionSpeedId, setMotionSpeedId] = useState(M_MOTION_SPEEDS[0].id)
  const [motionSmoothnessId, setMotionSmoothnessId] = useState(M_MOTION_SMOOTHNESS[0].id)
  const [settingId, setSettingId] = useState(M_SETTINGS[0].id)
  const [lightingId, setLightingId] = useState(M_LIGHTINGS[0].id)
  const [cameraBodyId, setCameraBodyId] = useState(M_CAMERA_BODIES[0].id)
  const [lensId, setLensId] = useState(M_LENSES[0].id)
  const [frameRateId, setFrameRateId] = useState(M_FRAME_RATES[0].id)
  const [dofId, setDofId] = useState(M_DEPTH_OF_FIELDS[0].id)
  const [moodId, setMoodId] = useState(M_MOODS[0].id)
  const [lutId, setLutId] = useState(M_LUTS[0].id)
  const [copied, setCopied] = useState(false)

  const qualityTag    = M_QUALITY_TAGS.find(x => x.id === qualityTagId)
  const shotType      = M_SHOT_TYPES.find(x => x.id === shotTypeId)
  const expression    = M_EXPRESSIONS.find(x => x.id === expressionId)
  const hairMovement  = M_HAIR_MOVEMENTS.find(x => x.id === hairMovementId)
  const makeupCatch   = M_MAKEUP_CATCHLIGHTS.find(x => x.id === makeupCatchlightId)
  const outfit        = M_OUTFITS.find(x => x.id === outfitId)
  const pose          = M_POSES.find(x => x.id === poseId)
  const eyeDirection  = M_EYE_DIRECTIONS.find(x => x.id === eyeDirectionId)
  const motionSpeed   = M_MOTION_SPEEDS.find(x => x.id === motionSpeedId)
  const motionSmooth  = M_MOTION_SMOOTHNESS.find(x => x.id === motionSmoothnessId)
  const setting       = M_SETTINGS.find(x => x.id === settingId)
  const lighting      = M_LIGHTINGS.find(x => x.id === lightingId)
  const cameraBody    = M_CAMERA_BODIES.find(x => x.id === cameraBodyId)
  const lens          = M_LENSES.find(x => x.id === lensId)
  const frameRate     = M_FRAME_RATES.find(x => x.id === frameRateId)
  const dof           = M_DEPTH_OF_FIELDS.find(x => x.id === dofId)
  const mood          = M_MOODS.find(x => x.id === moodId)
  const lut           = M_LUTS.find(x => x.id === lutId)

  const motionPrompt = [
    qualityTag.prompt,
    shotType.prompt,
    MOTION_FIXED_SUBJECT,
    expression.prompt,
    hairMovement.prompt,
    makeupCatch.prompt,
    outfit.prompt,
    pose.prompt,
    eyeDirection.prompt,
    motionSpeed.prompt,
    motionSmooth.prompt,
    setting.prompt,
    lighting.prompt,
    cameraBody.prompt,
    lens.prompt,
    frameRate.prompt,
    dof.prompt,
    mood.prompt,
    MOTION_FIXED_SUFFIX,
    lut.prompt,
  ].filter(Boolean).join(', ')

  function copyPrompt() {
    navigator.clipboard.writeText(motionPrompt).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  const CATS = [
    { key: 'qualityTag',       label: 'Quality Tags',      options: M_QUALITY_TAGS,       value: qualityTagId,       set: setQualityTagId,       current: qualityTag },
    { key: 'shotType',         label: 'Shot Type',         options: M_SHOT_TYPES,         value: shotTypeId,         set: setShotTypeId,         current: shotType },
    { key: 'expression',       label: 'Expression',        options: M_EXPRESSIONS,        value: expressionId,       set: setExpressionId,       current: expression },
    { key: 'hairMovement',     label: 'Hair Movement',     options: M_HAIR_MOVEMENTS,     value: hairMovementId,     set: setHairMovementId,     current: hairMovement },
    { key: 'makeupCatchlight', label: 'Makeup Catchlight', options: M_MAKEUP_CATCHLIGHTS, value: makeupCatchlightId, set: setMakeupCatchlightId, current: makeupCatch },
    { key: 'outfit',           label: 'Outfit in Motion',  options: M_OUTFITS,            value: outfitId,           set: setOutfitId,           current: outfit },
    { key: 'pose',             label: 'Pose & Action',     options: M_POSES,              value: poseId,             set: setPoseId,             current: pose },
    { key: 'eyeDirection',     label: 'Eye Direction',     options: M_EYE_DIRECTIONS,     value: eyeDirectionId,     set: setEyeDirectionId,     current: eyeDirection },
    { key: 'motionSpeed',      label: 'Motion Speed',      options: M_MOTION_SPEEDS,      value: motionSpeedId,      set: setMotionSpeedId,      current: motionSpeed },
    { key: 'motionSmoothness', label: 'Motion Smoothness', options: M_MOTION_SMOOTHNESS,  value: motionSmoothnessId, set: setMotionSmoothnessId, current: motionSmooth },
    { key: 'setting',          label: 'Setting / BG',      options: M_SETTINGS,           value: settingId,          set: setSettingId,          current: setting },
    { key: 'lighting',         label: 'Lighting',          options: M_LIGHTINGS,          value: lightingId,         set: setLightingId,         current: lighting },
    { key: 'cameraBody',       label: 'Camera Body',       options: M_CAMERA_BODIES,      value: cameraBodyId,       set: setCameraBodyId,       current: cameraBody },
    { key: 'lens',             label: 'Lens',              options: M_LENSES,             value: lensId,             set: setLensId,             current: lens },
    { key: 'frameRate',        label: 'Frame Rate',        options: M_FRAME_RATES,        value: frameRateId,        set: setFrameRateId,        current: frameRate },
    { key: 'dof',              label: 'Depth of Field',    options: M_DEPTH_OF_FIELDS,    value: dofId,              set: setDofId,              current: dof },
    { key: 'mood',             label: 'Mood / Aesthetic',  options: M_MOODS,              value: moodId,             set: setMoodId,             current: mood },
    { key: 'lut',              label: 'LUT',               options: M_LUTS,               value: lutId,              set: setLutId,              current: lut },
  ]

  const activeCat = CATS.find(c => c.key === activeKey)

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Horizontal category tab bar */}
      <div className="flex overflow-x-auto border-b border-gray-200 bg-white shrink-0">
        {CATS.map(cat => {
          const isActive = cat.key === activeKey
          return (
            <button
              key={cat.key}
              onClick={() => setActiveKey(cat.key)}
              className={`flex flex-col items-start px-4 py-2.5 shrink-0 border-b-2 transition-colors duration-75 cursor-pointer ${
                isActive ? 'border-gray-900 bg-gray-50' : 'border-transparent hover:bg-gray-50'
              }`}
            >
              <span className={`text-xs font-semibold whitespace-nowrap ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
                {cat.label}
              </span>
              <span className="text-xs text-gray-400 truncate max-w-28 mt-0.5">{cat.current.label}</span>
            </button>
          )
        })}
      </div>

      {/* Body — options left, output right */}
      <div className="flex flex-1 overflow-hidden">
        {/* Option grid */}
        <main className="flex-1 overflow-y-auto px-5 py-5">
          <div className="flex flex-wrap gap-2">
            {activeCat.options.map(o => (
              <button
                key={o.id}
                onClick={() => activeCat.set(o.id)}
                className={`text-sm px-3 py-1.5 rounded-md border cursor-pointer transition-all duration-100 ${
                  activeCat.value === o.id
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-900'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </main>

        {/* Output */}
        <aside className="w-80 shrink-0 border-l border-gray-200 bg-white flex flex-col gap-5 p-5 overflow-y-auto">
          <OutputBlock label="Motion Prompt" value={motionPrompt} copied={copied} onCopy={copyPrompt} />
        </aside>
      </div>
    </div>
  )
}

function OutputBlock({ label, value, copied, onCopy }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">{label}</span>
        <button
          onClick={onCopy}
          className={`text-xs font-medium px-3 py-1 rounded-md border cursor-pointer transition-all duration-150 ${
            copied
              ? 'bg-gray-900 text-white border-gray-900'
              : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-900'
          }`}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <textarea
        readOnly
        value={value}
        className="w-full min-h-28 text-sm leading-relaxed text-gray-700 bg-gray-50 border border-gray-100 rounded-lg p-3 resize-y font-sans"
      />
    </div>
  )
}

const PRESETS = [
  {
    id: 'beach_holiday',
    emoji: '🏖️',
    label: 'Beach Holiday',
    desc: 'Bikini, Bali beach, golden sun',
    values: { outfitId: 'red_bikini', makeupId: 'bare_face', sceneId: 'bali_beach_sunset', poseId: 'arms_wide_open', cameraId: 'golden_hour_handheld', hairstyleId: 'hair_beach_waves', shotTypeId: 'knees_up', expressionId: 'candid_laugh', eyeDirectionId: 'off_camera_left', energyId: 'playful_fun', lightingId: 'golden_hour', moodId: 'bright_airy', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'ootd',
    emoji: '👗',
    label: 'OOTD',
    desc: 'Mirror selfie, full fit, bedroom',
    values: { outfitId: 'denim_on_denim', makeupId: 'clean_girl', sceneId: 'dressing_room', poseId: 'mirror_pose', cameraId: 'iphone_portrait', hairstyleId: 'hair_half_up', shotTypeId: 'head_to_toe', expressionId: 'confident_smirk', eyeDirectionId: 'direct_camera', energyId: 'effortlessly_cool', lightingId: 'ring_light', moodId: 'instagram_influencer', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'podcast',
    emoji: '🎙️',
    label: 'Podcast',
    desc: 'Studio, talking, warm lighting',
    values: { outfitId: 'cardigan_cami', makeupId: 'soft_everyday', sceneId: 'podcast_studio', poseId: 'direct_talk', cameraId: 'eye_level_intimate', hairstyleId: 'hair_low_pony', shotTypeId: 'waist_up', expressionId: 'natural_smile', eyeDirectionId: 'off_camera_left', energyId: 'warm_approachable', lightingId: 'softbox_front', moodId: 'instagram_influencer', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'morning_routine',
    emoji: '☀️',
    label: 'Morning Routine',
    desc: 'Lounge set, bedroom, bare face',
    values: { outfitId: 'ribbed_lounge_set', makeupId: 'bare_face', sceneId: 'bedroom_morning', poseId: 'stretching_morning', cameraId: 'natural_window', hairstyleId: 'hair_messy_bun', shotTypeId: 'waist_up', expressionId: 'soft_neutral', eyeDirectionId: 'gazing_down', energyId: 'soft_dreamy', lightingId: 'golden_hour', moodId: 'soft_life', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'coffee_date',
    emoji: '☕',
    label: 'Coffee Date',
    desc: 'Café, wrap dress, warm glow',
    values: { outfitId: 'brunch_wrap_dress', makeupId: 'bb_cream_glow', sceneId: 'jakarta_specialty_cafe', poseId: 'mug_in_hands', cameraId: 'portrait_85', hairstyleId: 'hair_curtain_bangs', shotTypeId: 'head_shoulders', expressionId: 'playful_smile', eyeDirectionId: 'direct_camera', energyId: 'warm_approachable', lightingId: 'golden_hour', moodId: 'clean_girl', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'golden_hour_walk',
    emoji: '🌅',
    label: 'Golden Hour Walk',
    desc: 'Maxi dress, park, magic light',
    values: { outfitId: 'flowy_printed_maxi', makeupId: 'warm_bronze_lite', sceneId: 'park_morning', poseId: 'walking_toward_cam', cameraId: 'golden_hour_handheld', hairstyleId: 'hair_blown_back', shotTypeId: 'knees_up', expressionId: 'candid_laugh', eyeDirectionId: 'off_camera_left', energyId: 'effortlessly_cool', lightingId: 'golden_hour', moodId: 'bright_airy', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'night_out',
    emoji: '🌙',
    label: 'Night Out',
    desc: 'Sequin dress, VIP lounge, neon',
    values: { outfitId: 'sequin_mini', makeupId: 'cat_eye_glam', sceneId: 'vip_lounge', poseId: 'hand_on_hip', cameraId: 'blue_hour', hairstyleId: 'hair_voluminous_blowout', shotTypeId: 'knees_up', expressionId: 'confident_smirk', eyeDirectionId: 'direct_camera', energyId: 'mysterious_alluring', lightingId: 'neon_wash', moodId: 'dark_moody', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'talking_head',
    emoji: '📱',
    label: 'Talking Head',
    desc: 'Ring light, sofa, direct to cam',
    values: { outfitId: 'striped_button_up', makeupId: 'soft_everyday', sceneId: 'living_room_sofa', poseId: 'direct_talk', cameraId: 'ring_light_beauty', hairstyleId: 'hair_long_loose', shotTypeId: 'head_shoulders', expressionId: 'natural_smile', eyeDirectionId: 'direct_camera', energyId: 'warm_approachable', lightingId: 'ring_light', moodId: 'instagram_influencer', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'gym_fit',
    emoji: '💪',
    label: 'Gym Fit',
    desc: 'Sports set, outdoor, full body',
    values: { outfitId: 'tennis_skirt_crop', makeupId: 'bare_face', sceneId: 'park_morning', poseId: 'full_body_confident', cameraId: 'portrait_85', hairstyleId: 'hair_high_pony', shotTypeId: 'head_to_toe', expressionId: 'playful_smile', eyeDirectionId: 'direct_camera', energyId: 'powerful_commanding', lightingId: 'harsh_midday', moodId: 'sports_luxury', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'bali_vacation',
    emoji: '🌴',
    label: 'Bali Vacation',
    desc: 'Villa terrace, resort wear, VSCO',
    values: { outfitId: 'resort_linen', makeupId: 'sun_kissed_bronze', sceneId: 'bali_villa_terrace', poseId: 'crossed_legs_seated', cameraId: 'golden_hour_handheld', hairstyleId: 'hair_beach_waves', shotTypeId: 'knees_up', expressionId: 'candid_laugh', eyeDirectionId: 'off_camera_left', energyId: 'candid_unstaged', lightingId: 'golden_hour', moodId: 'vsco_film', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'work_from_home',
    emoji: '💻',
    label: 'Work From Home',
    desc: 'Home office, knit vest, pensive',
    values: { outfitId: 'knit_vest_basics', makeupId: 'clean_girl', sceneId: 'home_office', poseId: 'hand_chin', cameraId: 'natural_window', hairstyleId: 'hair_low_pony', shotTypeId: 'waist_up', expressionId: 'contemplative', eyeDirectionId: 'gazing_down', energyId: 'effortlessly_cool', lightingId: 'softbox_front', moodId: 'pinterest_clean', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'date_night',
    emoji: '🥂',
    label: 'Date Night',
    desc: 'Satin dress, izakaya, candlelight',
    values: { outfitId: 'satin_wrap_mini', makeupId: 'dewy_glam', sceneId: 'izakaya_bar', poseId: 'crossed_legs_seated', cameraId: 'portrait_85', hairstyleId: 'hair_updo_loose', shotTypeId: 'waist_up', expressionId: 'soft_neutral', eyeDirectionId: 'direct_camera', energyId: 'mysterious_alluring', lightingId: 'candlelight', moodId: 'old_money', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'airport_fit',
    emoji: '✈️',
    label: 'Airport Fit',
    desc: 'Trench coat, terminal, editorial',
    values: { outfitId: 'trench_coat_look', makeupId: 'model_off_duty', sceneId: 'airport_editorial', poseId: 'walking_toward_cam', cameraId: 'street_28', hairstyleId: 'hair_low_pony', shotTypeId: 'head_to_toe', expressionId: 'serious_editorial', eyeDirectionId: 'direct_camera', energyId: 'effortlessly_cool', lightingId: 'overcast', moodId: 'zara_campaign', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'rainy_day',
    emoji: '🌧️',
    label: 'Rainy Day Cozy',
    desc: 'Hoodie, café window, overcast',
    values: { outfitId: 'oversized_hoodie', makeupId: 'sleepy_girl', sceneId: 'cafe_window_seat', poseId: 'sitting_window', cameraId: 'natural_window', hairstyleId: 'hair_messy_bun', shotTypeId: 'waist_up', expressionId: 'contemplative', eyeDirectionId: 'gazing_down', energyId: 'soft_dreamy', lightingId: 'overcast', moodId: 'soft_life', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'high_fashion',
    emoji: '📸',
    label: 'High Fashion',
    desc: 'All black, gallery, Vogue edit',
    values: { outfitId: 'all_black_editorial', makeupId: 'graphic_liner', sceneId: 'art_gallery', poseId: 'full_body_confident', cameraId: 'medium_format', hairstyleId: 'hair_tight_bun', shotTypeId: 'head_to_toe', expressionId: 'serious_editorial', eyeDirectionId: 'direct_camera', energyId: 'high_fashion_cold', lightingId: 'split_lighting', moodId: 'vogue_italia', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'neon_night',
    emoji: '🌆',
    label: 'Neon Night',
    desc: 'Latex, neon alley, cinestill film',
    values: { outfitId: 'latex_bodysuit', makeupId: 'sultry_liner', sceneId: 'neon_night_alley', poseId: 'leaning_wall', cameraId: 'cinestill_50d', hairstyleId: 'hair_straight_sleek', shotTypeId: 'knees_up', expressionId: 'sultry_gaze', eyeDirectionId: 'direct_camera', energyId: 'mysterious_alluring', lightingId: 'neon_wash', moodId: 'dark_moody', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'old_money',
    emoji: '💎',
    label: 'Old Money',
    desc: 'Power suit, hotel lobby, Hasselblad',
    values: { outfitId: 'white_power_suit', makeupId: 'glass_skin', sceneId: 'hotel_lobby_marble', poseId: 'full_body_confident', cameraId: 'hasselblad_digital', hairstyleId: 'hair_straight_sleek', shotTypeId: 'head_to_toe', expressionId: 'serious_editorial', eyeDirectionId: 'direct_camera', energyId: 'aspirational_luxury', lightingId: 'softbox_front', moodId: 'old_money', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'y2k',
    emoji: '📻',
    label: 'Y2K Vibes',
    desc: 'Plaid, space buns, disposable cam',
    values: { outfitId: 'plaid_set', makeupId: 'pink_editorial', sceneId: 'south_jkt_mall', poseId: 'sunglasses_pulldown', cameraId: 'disposable_flash', hairstyleId: 'hair_space_buns', shotTypeId: 'waist_up', expressionId: 'playful_smile', eyeDirectionId: 'direct_camera', energyId: 'playful_fun', lightingId: 'split_lighting', moodId: 'y2k', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'rooftop_golden',
    emoji: '🏙️',
    label: 'Rooftop Golden Hour',
    desc: 'Floral midi, skyline, dreamy gaze',
    values: { outfitId: 'floral_midi', makeupId: 'warm_editorial', sceneId: 'rooftop_golden_hour', poseId: 'leaning_railing', cameraId: 'golden_rim_85', hairstyleId: 'hair_blown_back', shotTypeId: 'waist_up', expressionId: 'contemplative', eyeDirectionId: 'distant_horizon', energyId: 'soft_dreamy', lightingId: 'golden_hour', moodId: 'instagram_influencer', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'sunday_brunch',
    emoji: '🥐',
    label: 'Sunday Brunch',
    desc: 'Wrap dress, brunch table, peach tones',
    values: { outfitId: 'brunch_wrap_dress', makeupId: 'monochrome_peach', sceneId: 'brunch_table', poseId: 'eating_food', cameraId: 'portrait_4_5', hairstyleId: 'hair_half_up', shotTypeId: 'head_shoulders', expressionId: 'candid_laugh', eyeDirectionId: 'off_camera_left', energyId: 'girl_next_door', lightingId: 'golden_hour', moodId: 'bright_airy', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'streetwear',
    emoji: '🎒',
    label: 'Streetwear Drop',
    desc: 'Cargo, Jakarta street, editorial',
    values: { outfitId: 'cargo_crop', makeupId: 'bold_brow', sceneId: 'street_style_jkt', poseId: 'leaning_wall', cameraId: 'street_28', hairstyleId: 'hair_high_pony', shotTypeId: 'knees_up', expressionId: 'serious_editorial', eyeDirectionId: 'direct_camera', energyId: 'powerful_commanding', lightingId: 'harsh_midday', moodId: 'streetwear', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'beauty_closeup',
    emoji: '💋',
    label: 'Beauty Close-Up',
    desc: 'Red lip, studio void, butterfly light',
    values: { outfitId: 'feather_trim_top', makeupId: 'red_lip_classic', sceneId: 'perfume_shoot_bg', poseId: 'slow_look_up', cameraId: 'beauty_closeup_100mm', hairstyleId: 'hair_voluminous_blowout', shotTypeId: 'full_face', expressionId: 'lips_parted', eyeDirectionId: 'direct_camera', energyId: 'mysterious_alluring', lightingId: 'chiaroscuro', moodId: 'vogue_italia', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'bali_pool',
    emoji: '🏊',
    label: 'Bali Pool Day',
    desc: 'Bikini, infinity pool, Fuji film',
    values: { outfitId: 'red_bikini', makeupId: 'glossy_lip_only', sceneId: 'bali_infinity_pool', poseId: 'reclining_back', cameraId: 'fuji_400h', hairstyleId: 'hair_wet_look', shotTypeId: 'waist_up', expressionId: 'soft_neutral', eyeDirectionId: 'gazing_down', energyId: 'aspirational_luxury', lightingId: 'golden_hour', moodId: 'old_money', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'vintage_film',
    emoji: '📷',
    label: 'Vintage Film',
    desc: 'Band tee, flower market, Kodak',
    values: { outfitId: 'vintage_band_tee', makeupId: 'freckle_natural', sceneId: 'flower_market', poseId: 'arms_wide_open', cameraId: 'kodak_gold', hairstyleId: 'hair_beach_waves', shotTypeId: 'knees_up', expressionId: 'candid_laugh', eyeDirectionId: 'off_camera_left', energyId: 'candid_unstaged', lightingId: 'golden_hour', moodId: 'vsco_film', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'dark_academia',
    emoji: '📚',
    label: 'Dark Academia',
    desc: 'Plaid, reading nook, chiaroscuro',
    values: { outfitId: 'plaid_set', makeupId: 'cold_editorial', sceneId: 'reading_nook', poseId: 'reading_book', cameraId: 'film_grain_35mm', hairstyleId: 'hair_curtain_bangs', shotTypeId: 'waist_up', expressionId: 'contemplative', eyeDirectionId: 'gazing_down', energyId: 'mysterious_alluring', lightingId: 'chiaroscuro', moodId: 'dark_moody', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'jakarta_nightlife',
    emoji: '🌃',
    label: 'Jakarta Nightlife',
    desc: 'Cut-out dress, rooftop night, smoky',
    values: { outfitId: 'cutout_bodycon', makeupId: 'smoky_black', sceneId: 'rooftop_night', poseId: 'hand_on_hip', cameraId: 'cinematic_35', hairstyleId: 'hair_straight_sleek', shotTypeId: 'knees_up', expressionId: 'sultry_gaze', eyeDirectionId: 'direct_camera', energyId: 'mysterious_alluring', lightingId: 'blue_hour', moodId: 'dark_moody', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'self_care',
    emoji: '🧘',
    label: 'Self Care',
    desc: 'Lounge set, sunroom, eyes closed',
    values: { outfitId: 'ribbed_lounge_set', makeupId: 'skin_texture_glow', sceneId: 'sunroom', poseId: 'hug_self', cameraId: 'natural_window', hairstyleId: 'hair_messy_bun', shotTypeId: 'waist_up', expressionId: 'soft_neutral', eyeDirectionId: 'eyes_closed', energyId: 'soft_dreamy', lightingId: 'golden_hour', moodId: 'soft_life', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'brand_campaign',
    emoji: '💼',
    label: 'Brand Campaign',
    desc: 'Pastel coord, studio, clean smile',
    values: { outfitId: 'pastel_coord', makeupId: 'douyin_makeup', sceneId: 'perfume_shoot_bg', poseId: 'full_body_confident', cameraId: 'studio_beauty_box', hairstyleId: 'hair_voluminous_blowout', shotTypeId: 'head_to_toe', expressionId: 'natural_smile', eyeDirectionId: 'direct_camera', energyId: 'warm_approachable', lightingId: 'softbox_front', moodId: 'zara_campaign', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'bali_culture',
    emoji: '🛕',
    label: 'Bali Culture',
    desc: 'Boho maxi, temple grounds, misty',
    values: { outfitId: 'maxi_floral_boho', makeupId: 'warm_bronze_lite', sceneId: 'bali_temple', poseId: 'hands_prayer', cameraId: 'wide_24mm', hairstyleId: 'hair_updo_loose', shotTypeId: 'knees_up', expressionId: 'soft_neutral', eyeDirectionId: 'gazing_down', energyId: 'soft_dreamy', lightingId: 'overcast', moodId: 'vsco_film', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'power_move',
    emoji: '👊',
    label: 'Power Move',
    desc: 'Leather trench, skyline, commanding',
    values: { outfitId: 'leather_trench', makeupId: 'fox_eye', sceneId: 'jakarta_skyline_apt', poseId: 'full_body_confident', cameraId: 'widescreen_cinematic', hairstyleId: 'hair_straight_sleek', shotTypeId: 'head_to_toe', expressionId: 'serious_editorial', eyeDirectionId: 'direct_camera', energyId: 'powerful_commanding', lightingId: 'blue_hour', moodId: 'vogue_italia', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'bali_rice_terrace',
    emoji: '🌾',
    label: 'Bali Rice Terrace',
    desc: 'Boho dress, terraces, free spirit',
    values: { outfitId: 'wrap_blouse_linen', makeupId: 'bare_face', sceneId: 'bali_rice_terrace', poseId: 'arms_wide_open', cameraId: 'wide_24mm', hairstyleId: 'hair_blown_back', shotTypeId: 'knees_up', expressionId: 'candid_laugh', eyeDirectionId: 'off_camera_left', energyId: 'candid_unstaged', lightingId: 'overcast', moodId: 'vsco_film', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
  {
    id: 'euphoria_party',
    emoji: '✨',
    label: 'Euphoria Party',
    desc: 'Mesh dress, rhinestones, penthouse',
    values: { outfitId: 'mesh_overlay_dress', makeupId: 'euphoria_glitter', sceneId: 'penthouse_terrace_night', poseId: 'arms_overhead', cameraId: 'neon_light_color', hairstyleId: 'hair_voluminous_blowout', shotTypeId: 'knees_up', expressionId: 'candid_laugh', eyeDirectionId: 'looking_up', energyId: 'playful_fun', lightingId: 'neon_wash', moodId: 'y2k', outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true, cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true, eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true },
  },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('photo') // 'photo' | 'motion'
  const [outfitId, setOutfitId] = useState(OUTFITS[0].id)
  const [makeupId, setMakeupId] = useState(MAKEUPS[0].id)
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const [poseId, setPoseId] = useState(POSES[0].id)
  const [cameraId, setCameraId] = useState(CAMERAS[0].id)
  const [hairstyleId, setHairstyleId] = useState(HAIRSTYLES[0].id)
  const [copiedMain, setCopiedMain] = useState(false)
  const [copiedNeg, setCopiedNeg] = useState(false)
  const [copiedJson, setCopiedJson] = useState(false)
  const [outfitOn, setOutfitOn] = useState(true)
  const [makeupOn, setMakeupOn] = useState(true)
  const [sceneOn, setSceneOn] = useState(true)
  const [poseOn, setPoseOn] = useState(true)
  const [cameraOn, setCameraOn] = useState(true)
  const [hairstyleOn, setHairstyleOn] = useState(false)
  const [activeKey, setActiveKey] = useState('shotType')
  const [shotTypeId, setShotTypeId] = useState(SHOT_TYPES[0].id)
  const [expressionId, setExpressionId] = useState(EXPRESSIONS[0].id)
  const [eyeDirectionId, setEyeDirectionId] = useState(EYE_DIRECTIONS[0].id)
  const [energyId, setEnergyId] = useState(ENERGIES[0].id)
  const [lightingId, setLightingId] = useState(LIGHTINGS[0].id)
  const [moodId, setMoodId] = useState(MOODS[0].id)
  const [shotTypeOn, setShotTypeOn] = useState(true)
  const [expressionOn, setExpressionOn] = useState(true)
  const [eyeDirectionOn, setEyeDirectionOn] = useState(true)
  const [energyOn, setEnergyOn] = useState(true)
  const [lightingOn, setLightingOn] = useState(true)
  const [moodOn, setMoodOn] = useState(true)
  const [activePresetId, setActivePresetId] = useState(null)
  const [subjectName, setSubjectName] = useState('Aluna Indira')
  const [subjectAge, setSubjectAge] = useState(20)
  const [subjectGenderId, setSubjectGenderId] = useState('female')
  const [subjectNationalityId, setSubjectNationalityId] = useState('indonesian')
  const [subjectSkinId, setSubjectSkinId] = useState('light_olive_tan')
  const [subjectBodyId, setSubjectBodyId] = useState('hourglass')
  const [subjectFaceId, setSubjectFaceId] = useState('soft_oval')
  const [subjectEyeColorId, setSubjectEyeColorId] = useState('dark_brown')
  const [subjectHairColorId, setSubjectHairColorId] = useState('natural_black')
  const [subjectHairLengthId, setSubjectHairLengthId] = useState('long')
  const [subjectHairTypeId, setSubjectHairTypeId] = useState('wavy')
  const [subjectHeightId, setSubjectHeightId] = useState('160')

  const outfit    = OUTFITS.find(o => o.id === outfitId)
  const makeup    = MAKEUPS.find(m => m.id === makeupId)
  const scene     = SCENES.find(s => s.id === sceneId)
  const pose      = POSES.find(p => p.id === poseId)
  const camera    = CAMERAS.find(c => c.id === cameraId)
  const hairstyle = HAIRSTYLES.find(h => h.id === hairstyleId)
  const shotType    = SHOT_TYPES.find(s => s.id === shotTypeId)
  const expression  = EXPRESSIONS.find(e => e.id === expressionId)
  const eyeDirection = EYE_DIRECTIONS.find(e => e.id === eyeDirectionId)
  const energy      = ENERGIES.find(e => e.id === energyId)
  const lighting    = LIGHTINGS.find(l => l.id === lightingId)
  const mood        = MOODS.find(m => m.id === moodId)

  const subjectGender      = SUBJECT_GENDERS.find(g => g.id === subjectGenderId)
  const subjectNationality = SUBJECT_NATIONALITIES.find(n => n.id === subjectNationalityId)
  const subjectSkin        = SUBJECT_SKIN_TYPES.find(s => s.id === subjectSkinId)
  const subjectBody        = SUBJECT_BODY_TYPES.find(b => b.id === subjectBodyId)
  const subjectFace        = SUBJECT_FACE_TYPES.find(f => f.id === subjectFaceId)
  const subjectEyeColor    = SUBJECT_EYE_COLORS.find(e => e.id === subjectEyeColorId)
  const subjectHairColor   = SUBJECT_HAIR_COLORS.find(h => h.id === subjectHairColorId)
  const subjectHairLength  = SUBJECT_HAIR_LENGTHS.find(h => h.id === subjectHairLengthId)
  const subjectHairType    = SUBJECT_HAIR_TYPES.find(h => h.id === subjectHairTypeId)
  const subjectHeight      = SUBJECT_HEIGHTS.find(h => h.id === subjectHeightId)

  const shotPrefix = shotTypeOn ? `${shotType.prompt} of` : null
  const dynamicSubject = [
    `${subjectName.trim()} - a ${subjectAge} years old ${subjectNationality.prompt} ${subjectGender.prompt} influencer`,
    `${subjectFace.prompt} face with ${subjectEyeColor.prompt} eyes`,
    `${subjectSkin.prompt} skin`,
    `${subjectBody.prompt} figure`,
    `natural proportions, ${subjectHeight.prompt} height`,
    `${subjectHairLength.prompt} ${subjectHairColor.prompt} ${subjectHairType.prompt} hair`,
  ].join(', ')

  const mainPrompt = [
    FIXED_PREFIX,
    shotPrefix,
    dynamicSubject,
    expressionOn  && expression.prompt,
    makeupOn      && makeup.prompt,
    hairstyleOn   && hairstyle.prompt,
    outfitOn      && outfit.prompt,
    poseOn        && pose.prompt,
    eyeDirectionOn && eyeDirection.prompt,
    energyOn      && energy.prompt,
    sceneOn       && scene.prompt,
    lightingOn    && lighting.prompt,
    cameraOn      && camera.prompt,
    moodOn        && mood.prompt,
    FIXED_SUFFIX,
  ].filter(Boolean).join(', ')

  const negativePrompt = dedup([
    outfitOn && outfit.negative,
    makeupOn && makeup.negative,
    sceneOn  && scene.negative,
    BASE_NEGATIVE,
  ].filter(Boolean).join(', '))

  function copy(text, setCopied) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  function applyPreset(preset) {
    const v = preset.values
    setOutfitId(v.outfitId); setMakeupId(v.makeupId); setSceneId(v.sceneId); setPoseId(v.poseId)
    setCameraId(v.cameraId); setHairstyleId(v.hairstyleId); setShotTypeId(v.shotTypeId)
    setExpressionId(v.expressionId); setEyeDirectionId(v.eyeDirectionId); setEnergyId(v.energyId)
    setLightingId(v.lightingId); setMoodId(v.moodId)
    setOutfitOn(v.outfitOn); setMakeupOn(v.makeupOn); setSceneOn(v.sceneOn); setPoseOn(v.poseOn)
    setCameraOn(v.cameraOn); setHairstyleOn(v.hairstyleOn); setShotTypeOn(v.shotTypeOn)
    setExpressionOn(v.expressionOn); setEyeDirectionOn(v.eyeDirectionOn); setEnergyOn(v.energyOn)
    setLightingOn(v.lightingOn); setMoodOn(v.moodOn)
    setActivePresetId(preset.id)
  }

  function randomize() {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)].id
    setOutfitId(pick(OUTFITS))
    setMakeupId(pick(MAKEUPS))
    setSceneId(pick(SCENES))
    setPoseId(pick(POSES))
    setCameraId(pick(CAMERAS))
    if (hairstyleOn) setHairstyleId(pick(HAIRSTYLES))
    setShotTypeId(pick(SHOT_TYPES))
    setExpressionId(pick(EXPRESSIONS))
    setEyeDirectionId(pick(EYE_DIRECTIONS))
    setEnergyId(pick(ENERGIES))
    setLightingId(pick(LIGHTINGS))
    setMoodId(pick(MOODS))
  }

  const CATS = [
    { key: 'shotType',     label: 'Shot Type',       options: SHOT_TYPES,    value: shotTypeId,     set: setShotTypeId,     on: shotTypeOn,     toggle: () => setShotTypeOn(v => !v),     current: shotType },
    { key: 'expression',   label: 'Expression',      options: EXPRESSIONS,   value: expressionId,   set: setExpressionId,   on: expressionOn,   toggle: () => setExpressionOn(v => !v),   current: expression },
    { key: 'makeup',       label: 'Makeup / Hair',   options: MAKEUPS,       value: makeupId,       set: setMakeupId,       on: makeupOn,       toggle: () => setMakeupOn(v => !v),       current: makeup, secondaryOptions: HAIRSTYLES, secondaryValue: hairstyleId, secondarySet: setHairstyleId, secondaryOn: hairstyleOn, secondaryToggle: () => setHairstyleOn(v => !v), secondaryCurrent: hairstyle, secondaryLabel: 'Hair' },
    { key: 'outfit',       label: 'Outfit',          options: OUTFITS,       value: outfitId,       set: setOutfitId,       on: outfitOn,       toggle: () => setOutfitOn(v => !v),       current: outfit },
    { key: 'pose',         label: 'Pose & Action',   options: POSES,         value: poseId,         set: setPoseId,         on: poseOn,         toggle: () => setPoseOn(v => !v),         current: pose },
    { key: 'eyeDirection', label: 'Eye Direction',   options: EYE_DIRECTIONS, value: eyeDirectionId, set: setEyeDirectionId, on: eyeDirectionOn, toggle: () => setEyeDirectionOn(v => !v), current: eyeDirection },
    { key: 'energy',       label: 'Energy / Vibe',   options: ENERGIES,      value: energyId,       set: setEnergyId,       on: energyOn,       toggle: () => setEnergyOn(v => !v),       current: energy },
    { key: 'scene',        label: 'Setting / BG',    options: SCENES,        value: sceneId,        set: setSceneId,        on: sceneOn,        toggle: () => setSceneOn(v => !v),        current: scene },
    { key: 'lighting',     label: 'Lighting',        options: LIGHTINGS,     value: lightingId,     set: setLightingId,     on: lightingOn,     toggle: () => setLightingOn(v => !v),     current: lighting },
    { key: 'camera',       label: 'Camera & Lens',   options: CAMERAS,       value: cameraId,       set: setCameraId,       on: cameraOn,       toggle: () => setCameraOn(v => !v),       current: camera },
    { key: 'mood',         label: 'Mood / Aesthetic', options: MOODS,        value: moodId,         set: setMoodId,         on: moodOn,         toggle: () => setMoodOn(v => !v),         current: mood },
  ]

  const activeCat = CATS.find(c => c.key === activeKey)

  return (
    <div className="h-screen bg-gray-50 font-sans flex flex-col overflow-hidden">

      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-sm font-semibold text-gray-900">Lunadira Prompt Builder</h1>
          <p className="text-xs text-gray-400">Generate ready-to-paste prompts for the Lunadira LoRA model</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => setActiveTab('photo')}
              className={`text-xs font-medium px-4 py-1.5 cursor-pointer transition-all duration-100 ${activeTab === 'photo' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:text-gray-900'}`}
            >Photo</button>
            <button
              onClick={() => setActiveTab('motion')}
              className={`text-xs font-medium px-4 py-1.5 cursor-pointer transition-all duration-100 ${activeTab === 'motion' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:text-gray-900'}`}
            >Motion</button>
          </div>
          {activeTab === 'photo' && (
            <button onClick={randomize} className="text-sm font-medium px-4 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-gray-900 hover:text-gray-900 cursor-pointer transition-all duration-100">
              Random
            </button>
          )}
        </div>
      </header>

      {/* 3-panel body */}
      {activeTab === 'motion' && <MotionBuilder />}
      {activeTab === 'photo' && <>
        {/* Subject Bar */}
        <SubjectBar
          subjectName={subjectName} setSubjectName={setSubjectName}
          subjectAge={subjectAge} setSubjectAge={setSubjectAge}
          subjectGenderId={subjectGenderId} setSubjectGenderId={setSubjectGenderId}
          subjectNationalityId={subjectNationalityId} setSubjectNationalityId={setSubjectNationalityId}
          subjectHeightId={subjectHeightId} setSubjectHeightId={setSubjectHeightId}
          subjectSkinId={subjectSkinId} setSubjectSkinId={setSubjectSkinId}
          subjectBodyId={subjectBodyId} setSubjectBodyId={setSubjectBodyId}
          subjectFaceId={subjectFaceId} setSubjectFaceId={setSubjectFaceId}
          subjectEyeColorId={subjectEyeColorId} setSubjectEyeColorId={setSubjectEyeColorId}
          subjectHairLengthId={subjectHairLengthId} setSubjectHairLengthId={setSubjectHairLengthId}
          subjectHairColorId={subjectHairColorId} setSubjectHairColorId={setSubjectHairColorId}
          subjectHairTypeId={subjectHairTypeId} setSubjectHairTypeId={setSubjectHairTypeId}
        />

        {/* Body — 3 columns */}
        <div className="flex flex-1 overflow-hidden">

          {/* Left — Presets only */}
          <nav className="w-52 shrink-0 border-r border-gray-200 bg-white flex flex-col overflow-y-auto py-3">
            {PRESETS.map(preset => {
              const isActive = preset.id === activePresetId
              return (
                <button
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className={`w-full text-left px-4 py-2 flex items-start gap-2 transition-colors duration-75 cursor-pointer border-l-2 ${isActive ? 'bg-gray-50 border-gray-900' : 'border-transparent hover:bg-gray-50'}`}
                >
                  <span className="text-sm leading-none mt-0.5 shrink-0">{preset.emoji}</span>
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold truncate ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>{preset.label}</p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{preset.desc}</p>
                  </div>
                </button>
              )
            })}
          </nav>

          {/* Center — Horizontal category tabs + option grid */}
          <main className="flex flex-col flex-1 overflow-hidden">
            {/* Category tab bar */}
            <div className="flex overflow-x-auto border-b border-gray-200 bg-white shrink-0">
              {CATS.map(cat => {
                const isActive = cat.key === activeKey
                return (
                  <button
                    key={cat.key}
                    onClick={() => setActiveKey(cat.key)}
                    className={`flex flex-col items-start px-4 py-2.5 shrink-0 border-b-2 transition-colors duration-75 cursor-pointer ${
                      isActive ? 'border-gray-900 bg-gray-50' : 'border-transparent hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={cat.on}
                        onChange={e => { e.stopPropagation(); cat.toggle() }}
                        onClick={e => e.stopPropagation()}
                        className="w-3 h-3 cursor-pointer accent-gray-900 shrink-0"
                      />
                      <span className={`text-xs font-semibold whitespace-nowrap ${isActive ? 'text-gray-900' : cat.on ? 'text-gray-700' : 'text-gray-300'}`}>
                        {cat.label}
                      </span>
                    </div>
                    {cat.on && (
                      <span className="text-xs text-gray-400 truncate max-w-28 mt-0.5 pl-4.5">{cat.current.label}</span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Option grid */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="flex flex-wrap gap-2">
                {activeCat.options.map(o => (
                  <button
                    key={o.id}
                    onClick={() => activeCat.set(o.id)}
                    className={`text-sm px-3 py-1.5 rounded-md border cursor-pointer transition-all duration-100 ${
                      activeCat.value === o.id
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-900'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              {activeCat.secondaryOptions && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <input type="checkbox" checked={activeCat.secondaryOn} onChange={activeCat.secondaryToggle} style={{ cursor: 'pointer' }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#6b7280' }}>{activeCat.secondaryLabel}</span>
                  </div>
                  <select
                    value={activeCat.secondaryValue}
                    onChange={e => activeCat.secondarySet(e.target.value)}
                    className="w-full text-sm px-3 py-1.5 rounded-md border border-gray-200 bg-white text-gray-700 cursor-pointer focus:outline-none focus:border-gray-400"
                  >
                    {activeCat.secondaryOptions.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
                  </select>
                </div>
              )}
            </div>
          </main>

          {/* Right — Prompt output */}
          <aside className="w-80 shrink-0 border-l border-gray-200 bg-white flex flex-col gap-5 p-5 overflow-y-auto">
            <OutputBlock label="Main Prompt"     value={mainPrompt}     copied={copiedMain} onCopy={() => copy(mainPrompt,     setCopiedMain)} />
            <OutputBlock label="Negative Prompt" value={negativePrompt} copied={copiedNeg}  onCopy={() => copy(negativePrompt, setCopiedNeg)}  />
            <OutputBlock
              label="Modular JSON"
              value={JSON.stringify(buildModularJSON({ outfit, makeup, scene, pose, camera, hairstyle, shotType, expression, eyeDirection, energy, lighting, mood, outfitOn, makeupOn, sceneOn, poseOn, cameraOn, hairstyleOn, shotTypeOn, expressionOn, eyeDirectionOn, energyOn, lightingOn, moodOn }), null, 2)}
              copied={copiedJson}
              onCopy={() => copy(JSON.stringify(buildModularJSON({ outfit, makeup, scene, pose, camera, hairstyle, shotType, expression, eyeDirection, energy, lighting, mood, outfitOn, makeupOn, sceneOn, poseOn, cameraOn, hairstyleOn, shotTypeOn, expressionOn, eyeDirectionOn, energyOn, lightingOn, moodOn }), null, 2), setCopiedJson)}
            />
          </aside>

        </div>
      </>}
    </div>
  )
}
