/**
 * ELITE PARFUM - App Logic v2.0.0
 */
'use strict';

const DB = {
  hombre: [
    { id: 1,  brand: 'Armaf',           name: 'Club de Nuit Intense Man EDT',           volume: '105ml', price: 1300 },
    { id: 2,  brand: 'Lattafa',         name: 'Khamrah EDP',                            volume: '100ml', price: 1300 },
    { id: 3,  brand: 'Afnan',           name: '9PM EDP',                                volume: '100ml', price: 1200 },
    { id: 4,  brand: 'Rasasi',          name: 'Hawas For Him EDP',                      volume: '100ml', price: 1150 },
    { id: 5,  brand: 'Afnan',           name: 'Turathi Blue EDP',                       volume: '100ml', price: 1300 },
    { id: 6,  brand: 'Lattafa',         name: 'Fakhar Black EDP',                       volume: '100ml', price:  950 },
    { id: 7,  brand: 'FA Paris',        name: 'Liquid Brun EDP',                        volume: '100ml', price: 1450 },
    { id: 8,  brand: 'Lattafa',         name: 'His Confession EDP',                     volume: '100ml', price: 1400 },
    { id: 9,  brand: 'Armaf',           name: 'Odyssey Mandarin Sky EDP',               volume: '100ml', price: 1300 },
    { id: 10, brand: 'Lattafa',         name: 'Pride Pisa EDP',                         volume: '100ml', price: 1550 },
    { id: 11, brand: 'Armaf',           name: 'Oros Uomo EDP',                          volume: '100ml', price: 2550 },
    { id: 12, brand: 'Le Bonheur',      name: 'Black Cavalier Royalty',                 volume: '100ml', price: 1950 },
    { id: 13, brand: 'Armaf',           name: 'Odyssey Artisto EDP',                    volume: '100ml', price: 1400 },
    { id: 14, brand: 'Armaf',           name: 'Odyssey Spectra Bleu Edition',           volume: '100ml', price: 1350 },
    { id: 15, brand: 'Lattafa',         name: 'Asad Elixir EDP',                        volume: '100ml', price: 1300 },
    { id: 16, brand: 'Armaf',           name: 'Odyssey Aqua Edition EDP',               volume: '100ml', price: 1150 },
    { id: 17, brand: 'Armaf',           name: 'Odyssey Tyrant Special Edition',         volume: '100ml', price: 1100 },
    { id: 18, brand: 'Armaf',           name: 'Odyssey Homme EDP',                      volume: '100ml', price: 1100, slug: 'odyssey-homme-100ml' },
    { id: 19, brand: 'Armaf',           name: 'Odyssey Aoud EDP',                       volume: '100ml', price: 1050 },
    { id: 20, brand: 'Afnan',           name: 'Supremacy Silver EDP',                   volume: '100ml', price: 1050 },
    { id: 21, brand: 'Armaf',           name: 'Odyssey Wild One Gold Edition',          volume: '100ml', price: 1050 },
    { id: 22, brand: 'Armaf',           name: 'Odyssey White Edition',                  volume: '100ml', price: 1000 },
    { id: 23, brand: 'Lattafa',         name: 'Asad EDP',                               volume: '100ml', price:  950 },
    { id: 24, brand: 'Armaf',           name: 'Hunter Intense EDP',                     volume: '100ml', price:  950 },
    { id: 25, brand: 'Armaf',           name: 'Hunter Men EDP',                         volume: '100ml', price:  950 },
    { id: 26, brand: 'Armaf',           name: 'Tres Nuit Pour Homme EDP',               volume: '100ml', price:  900 },
    { id: 27, brand: 'Armaf',           name: 'Hunter Jungle Man EDP',                  volume: '100ml', price:  900 },
    { id: 28, brand: 'Lattafa',         name: 'Asad Zanzibar EDP',                      volume: '100ml', price:  850 },
    { id: 29, brand: 'Al Haramain',     name: 'Amber Oud Aqua Dubai EDP',               volume: '60ml',  price: 2138 },
    { id: 30, brand: 'Emper',           name: 'Stallion 53 EDP',                        volume: '100ml', price:  825 },
    { id: 31, brand: 'Armaf',           name: 'Club de Nuit Blue Iconic EDP',           volume: '105ml', price: 1638 },
    { id: 32, brand: 'Dumont',          name: 'Nitro Red Intensely Pour Homme Extrait', volume: '100ml', price: 1825 },
  ],  mujer: [
    { id: 1,  brand: 'Rasasi',          name: 'Hawas For Her Diva EDP',                volume: '100ml', price: 1650 },
    { id: 2,  brand: 'Rasasi',          name: 'Hawas For Her Eclat EDP',               volume: '100ml', price: 1450 },
    { id: 3,  brand: 'Lattafa',         name: 'Eclaire Banoffi EDP',                   volume: '100ml', price: 1400 },
    { id: 4,  brand: 'Lattafa',         name: 'Eclaire Pistache EDP',                  volume: '100ml', price: 1400 },
    { id: 5,  brand: 'Lattafa',         name: 'Eclaire EDP',                           volume: '100ml', price: 1400 },
    { id: 6,  brand: 'Rasasi',          name: 'Hawas For Her EDP',                     volume: '100ml', price: 1350 },
    { id: 7,  brand: 'Lattafa',         name: 'Yara Elixir EDP',                       volume: '100ml', price: 1300 },
    { id: 8,  brand: 'Armaf',           name: 'Club de Nuit Woman EDP',                volume: '105ml', price: 1150, slug: 'club-de-nuit-woman-105ml' },
    { id: 9,  brand: 'Lattafa',         name: 'Nebras EDP',                            volume: '100ml', price: 1150 },
    { id: 10, brand: 'Zakat',           name: 'Noble Amethyst EDP',                    volume: '100ml', price: 1150 },
    { id: 11, brand: 'Lattafa',         name: 'Mayar Cherry Intense EDP',              volume: '100ml', price: 1150 },
    { id: 12, brand: 'Lattafa',         name: 'Yara EDP',                              volume: '100ml', price: 1050 },
    { id: 13, brand: 'Lattafa',         name: 'Yara Candy EDP',                        volume: '100ml', price: 1050 },
    { id: 14, brand: 'Lattafa',         name: 'Mayar Natural Intense EDP',             volume: '100ml', price: 1050 },
    { id: 15, brand: 'Lattafa',         name: 'Yara Moi EDP',                          volume: '100ml', price:  950 },
    { id: 16, brand: 'Lattafa',         name: 'Yara Tous EDP',                         volume: '100ml', price:  950 },
    { id: 17, brand: 'Al Wataniah',     name: 'Shagaf Al Ward EDP',                    volume: '100ml', price:  950 },
    { id: 18, brand: 'Lattafa',         name: 'Rouat Al Musk EDP',                     volume: '100ml', price:  950 },
    { id: 19, brand: 'Lattafa',         name: 'Mayar EDP',                             volume: '100ml', price:  950 },
    { id: 20, brand: 'Lattafa',         name: 'Fakhar Rose EDP',                       volume: '100ml', price:  900 },
    { id: 21, brand: 'Rasasi',          name: 'Aiyara Pour Femme EDP',                 volume: '100ml', price:  850 },
    { id: 22, brand: 'Fragrance World', name: 'Shalina Exclusive Royal Essence',       volume: '100ml', price:  800 },
    { id: 23, brand: 'Nusuk',           name: 'Ana Al Awwal Golden EDP',               volume: '100ml', price:  800 },
    { id: 24, brand: 'Asdaaf',          name: 'Ameerat Al Arab Prive Rose EDP',        volume: '100ml', price:  850 },
    { id: 25, brand: 'Ard Al Zaafaran', name: 'Hayaati Exotic EDP',                    volume: '100ml', price:  900 },
    { id: 26, brand: 'Al Wataniah',     name: 'Ameerati EDP',                          volume: '100ml', price:  650 },
    { id: 27, brand: 'Lattafa',         name: 'Ser Al Ameer Al Ghalia EDP',            volume: '100ml', price:  650 },
    { id: 28, brand: 'Lattafa',         name: 'Opulent Musk EDP',                      volume: '100ml', price:  650 },
    { id: 29, brand: 'Lattafa',         name: 'Hayaati Florence EDP',                  volume: '100ml', price:  800 },
    { id: 30, brand: 'Lattafa',         name: 'Her Confession EDP',                    volume: '100ml', price: 1450 },
    { id: 31, brand: 'Lattafa',         name: 'Haya EDP',                              volume: '100ml', price: 1000 },
    { id: 32, brand: 'Lattafa',         name: 'Badee Al Oud Honor',                    volume: '100ml', price: 1000 },
  ],  decants_hombre: [
    { id: 1,  brand: 'Armaf',           name: 'Club de Nuit Intense Man EDT',           volume: '105ml', price5: 120, price10: 190 },
    { id: 2,  brand: 'Lattafa',         name: 'Khamrah EDP',                            volume: '100ml', price5: 125, price10: 200 },
    { id: 3,  brand: 'Afnan',           name: '9PM EDP',                                volume: '100ml', price5: 115, price10: 185 },
    { id: 4,  brand: 'Rasasi',          name: 'Hawas For Him EDP',                      volume: '100ml', price5: 115, price10: 180 },
    { id: 5,  brand: 'Afnan',           name: 'Turathi Blue EDP',                       volume: '100ml', price5: 125, price10: 200 },
    { id: 6,  brand: 'Lattafa',         name: 'Fakhar Black EDP',                       volume: '100ml', price5: 100, price10: 150 },
    { id: 7,  brand: 'FA Paris',        name: 'Liquid Brun EDP',                        volume: '100ml', price5: 135, price10: 220 },
    { id: 8,  brand: 'Lattafa',         name: 'His Confession EDP',                     volume: '100ml', price5: 130, price10: 210 },
    { id: 9,  brand: 'Armaf',           name: 'Odyssey Mandarin Sky EDP',               volume: '100ml', price5: 125, price10: 200 },
    { id: 10, brand: 'Lattafa',         name: 'Pride Pisa EDP',                         volume: '100ml', price5: 140, price10: 230 },
    { id: 11, brand: 'Armaf',           name: 'Oros Uomo EDP',                          volume: '100ml', price5: 210, price10: 365 },
    { id: 12, brand: 'Le Bonheur',      name: 'Black Cavalier Royalty',                 volume: '100ml', price5: 170, price10: 285 },
    { id: 13, brand: 'Armaf',           name: 'Odyssey Artisto EDP',                    volume: '100ml', price5: 130, price10: 210 },
    { id: 14, brand: 'Armaf',           name: 'Odyssey Spectra Bleu Edition',           volume: '100ml', price5: 125, price10: 205 },
    { id: 15, brand: 'Lattafa',         name: 'Asad Elixir EDP',                        volume: '100ml', price5: 125, price10: 200 },
    { id: 16, brand: 'Armaf',           name: 'Odyssey Aqua Edition EDP',               volume: '100ml', price5: 115, price10: 180 },
    { id: 17, brand: 'Armaf',           name: 'Odyssey Tyrant Special Edition',         volume: '100ml', price5: 110, price10: 170 },
    { id: 18, brand: 'Armaf',           name: 'Odyssey Homme EDP',                      volume: '100ml', price5: 110, price10: 170, slug: 'odyssey-homme-100ml' },
    { id: 19, brand: 'Armaf',           name: 'Odyssey Aoud EDP',                       volume: '100ml', price5: 105, price10: 165 },
    { id: 20, brand: 'Afnan',           name: 'Supremacy Silver EDP',                   volume: '100ml', price5: 105, price10: 165 },
    { id: 21, brand: 'Armaf',           name: 'Odyssey Wild One Gold Edition',          volume: '100ml', price5: 105, price10: 165 },
    { id: 22, brand: 'Armaf',           name: 'Odyssey White Edition',                  volume: '100ml', price5: 105, price10: 160 },
    { id: 23, brand: 'Lattafa',         name: 'Asad EDP',                               volume: '100ml', price5: 100, price10: 150 },
    { id: 24, brand: 'Armaf',           name: 'Hunter Intense EDP',                     volume: '100ml', price5: 100, price10: 150 },
    { id: 25, brand: 'Armaf',           name: 'Hunter Men EDP',                         volume: '100ml', price5: 100, price10: 150 },
    { id: 26, brand: 'Armaf',           name: 'Tres Nuit Pour Homme EDP',               volume: '100ml', price5:  95, price10: 145 },
    { id: 27, brand: 'Armaf',           name: 'Hunter Jungle Man EDP',                  volume: '100ml', price5:  95, price10: 145 },
    { id: 28, brand: 'Lattafa',         name: 'Asad Zanzibar EDP',                      volume: '100ml', price5:  95, price10: 135 },
    { id: 29, brand: 'Al Haramain',     name: 'Amber Oud Aqua Dubai EDP',               volume: '60ml',  price5: 200, price10: 360 },
    { id: 30, brand: 'Emper',           name: 'Stallion 53 EDP',                        volume: '100ml', price5:  95, price10: 140 },
    { id: 31, brand: 'Armaf',           name: 'Club de Nuit Blue Iconic EDP',           volume: '105ml', price5: 155, price10: 255 },
    { id: 32, brand: 'Dumont',          name: 'Nitro Red Intensely Pour Homme Extrait', volume: '100ml', price5: 175, price10: 295 },
  ],  decants_mujer: [
    { id: 1,  brand: 'Rasasi',          name: 'Hawas For Her Diva EDP',                volume: '100ml', price5: 150, price10: 245 },
    { id: 2,  brand: 'Rasasi',          name: 'Hawas For Her Eclat EDP',               volume: '100ml', price5: 135, price10: 220 },
    { id: 3,  brand: 'Lattafa',         name: 'Eclaire Banoffi EDP',                   volume: '100ml', price5: 130, price10: 210 },
    { id: 4,  brand: 'Lattafa',         name: 'Eclaire Pistache EDP',                  volume: '100ml', price5: 130, price10: 210 },
    { id: 5,  brand: 'Lattafa',         name: 'Eclaire EDP',                           volume: '100ml', price5: 130, price10: 210 },
    { id: 6,  brand: 'Rasasi',          name: 'Hawas For Her EDP',                     volume: '100ml', price5: 125, price10: 205 },
    { id: 7,  brand: 'Lattafa',         name: 'Yara Elixir EDP',                       volume: '100ml', price5: 125, price10: 200 },
    { id: 8,  brand: 'Armaf',           name: 'Club de Nuit Woman EDP',                volume: '105ml', price5: 110, price10: 170, slug: 'club-de-nuit-woman-105ml' },
    { id: 9,  brand: 'Lattafa',         name: 'Nebras EDP',                            volume: '100ml', price5: 115, price10: 180 },
    { id: 10, brand: 'Zakat',           name: 'Noble Amethyst EDP',                    volume: '100ml', price5: 115, price10: 180 },
    { id: 11, brand: 'Lattafa',         name: 'Mayar Cherry Intense EDP',              volume: '100ml', price5: 115, price10: 180 },
    { id: 12, brand: 'Lattafa',         name: 'Yara EDP',                              volume: '100ml', price5: 105, price10: 165 },
    { id: 13, brand: 'Lattafa',         name: 'Yara Candy EDP',                        volume: '100ml', price5: 105, price10: 165 },
    { id: 14, brand: 'Lattafa',         name: 'Mayar Natural Intense EDP',             volume: '100ml', price5: 105, price10: 165 },
    { id: 15, brand: 'Lattafa',         name: 'Yara Moi EDP',                          volume: '100ml', price5: 100, price10: 150 },
    { id: 16, brand: 'Lattafa',         name: 'Yara Tous EDP',                         volume: '100ml', price5: 100, price10: 150 },
    { id: 17, brand: 'Al Wataniah',     name: 'Shagaf Al Ward EDP',                    volume: '100ml', price5: 100, price10: 150 },
    { id: 18, brand: 'Lattafa',         name: 'Rouat Al Musk EDP',                     volume: '100ml', price5: 100, price10: 150 },
    { id: 19, brand: 'Lattafa',         name: 'Mayar EDP',                             volume: '100ml', price5: 100, price10: 150 },
    { id: 20, brand: 'Lattafa',         name: 'Fakhar Rose EDP',                       volume: '100ml', price5:  95, price10: 145 },
    { id: 21, brand: 'Rasasi',          name: 'Aiyara Pour Femme EDP',                 volume: '100ml', price5:  95, price10: 135 },
    { id: 22, brand: 'Fragrance World', name: 'Shalina Exclusive Royal Essence',       volume: '100ml', price5:  90, price10: 130 },
    { id: 23, brand: 'Nusuk',           name: 'Ana Al Awwal Golden EDP',               volume: '100ml', price5:  90, price10: 130 },
    { id: 24, brand: 'Asdaaf',          name: 'Ameerat Al Arab Prive Rose EDP',        volume: '100ml', price5:  95, price10: 135 },
    { id: 25, brand: 'Ard Al Zaafaran', name: 'Hayaati Exotic EDP',                    volume: '100ml', price5:  95, price10: 145 },
    { id: 26, brand: 'Al Wataniah',     name: 'Ameerati EDP',                          volume: '100ml', price5:  80, price10: 110 },
    { id: 27, brand: 'Lattafa',         name: 'Ser Al Ameer Al Ghalia EDP',            volume: '100ml', price5:  80, price10: 110 },
    { id: 28, brand: 'Lattafa',         name: 'Opulent Musk EDP',                      volume: '100ml', price5:  80, price10: 110 },
    { id: 29, brand: 'Lattafa',         name: 'Hayaati Florence EDP',                  volume: '100ml', price5:  90, price10: 130 },
    { id: 30, brand: 'Lattafa',         name: 'Her Confession EDP',                    volume: '100ml', price5: 145, price10: 235 },
    { id: 31, brand: 'Lattafa',         name: 'Haya EDP',                              volume: '100ml', price5: 110, price10: 175 },
    { id: 32, brand: 'Lattafa',         name: 'Badee Al Oud Honor',                    volume: '100ml', price5: 110, price10: 175 },
  ],
};
/* HELPERS */
function slugify(str) {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s-]/g,'').trim().replace(/\s+/g,'-').replace(/-+/g,'-');
}
function cleanSlug(name) {
  return slugify(name.replace(/\b(EAU\s+DE\s+PARFUM|EAU\s+DE\s+TOILETTE|EDP|EDT)\b/gi,'').replace(/\s+/g,' ').trim());
}
function formatLps(amount) {
  return 'L ' + amount.toLocaleString('es-HN',{minimumFractionDigits:2,maximumFractionDigits:2});
}
function buildWAUrl(productName,brand,volume,size,price) {
  var sizeLabel = size==='full' ? 'Botella completa '+volume : 'Decant '+size;
  var msg = 'Hola! Me interesa:\n\n' + productName + '\nMarca: '+brand+'\nTam: '+sizeLabel+'\nPrecio: '+formatLps(price)+'\n\nEsta disponible?';
  return 'https://wa.me/50432536018?text='+encodeURIComponent(msg);
}

/* IMAGE PLACEHOLDER */
var IMG_PH = '<div class="img-placeholder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg><span>Imagen proxima</span></div>';

/* CAROUSEL BUILDER */
function buildCarousel(slug,category,cardId) {
  var f = category==='mujer'?'perfumes-mujer':category==='hombre'?'perfumes-hombre':category==='decants_mujer'?'decants-mujer':'decants-hombre';
  var base='./assets/img/'+f+'/'+slug;
  var ph = IMG_PH.replace(/"/g,'&quot;');
  var slides='';
  for(var i=1;i<=3;i++) {
    slides+='<div class="carousel-slide" role="img" aria-label="Imagen '+i+'"><img src="'+base+'/'+i+'.jpg" alt="Vista '+i+'" loading="'+(i===1?'eager':'lazy')+'" decoding="async" onerror="if(this.src.endsWith(\'.jpg\')){this.src=this.src.replace(\'.jpg\',\'.png\')}else{this.parentElement.innerHTML=\''+ph+'\'}" /></div>';
  }
  var dots='<button class="carousel-dot active" data-index="0" aria-label="Imagen 1"></button><button class="carousel-dot" data-index="1" aria-label="Imagen 2"></button><button class="carousel-dot" data-index="2" aria-label="Imagen 3"></button>';
  return '<div class="card-carousel" data-carousel-id="'+cardId+'"><div class="carousel-track" aria-live="polite">'+slides+'</div><button class="carousel-btn carousel-btn--prev" aria-label="Imagen anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg></button><button class="carousel-btn carousel-btn--next" aria-label="Imagen siguiente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></button><div class="carousel-dots" role="tablist">'+dots+'</div><button class="carousel-expand" aria-label="Ampliar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button></div>';
}

/* WA SVG */
var WA_SVG = '<svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.989.574 3.842 1.565 5.405L2.04 21.98l4.7-1.504A9.932 9.932 0 0012 22c5.523 0 10-4.477 10-10S17.522 2 11.999 2zM12 20.024a8.011 8.011 0 01-4.088-1.116l-.293-.174-3.044.974.996-3.018-.19-.31A8.02 8.02 0 013.976 12c0-4.426 3.6-8.024 8.024-8.024s8.024 3.598 8.024 8.024-3.6 8.024-8.024 8.024z"/></svg>';

/* CART STATE */
var cart=[];
function getCartItem(id,cat){return cart.find(function(i){return i.id===id&&i.category===cat;});}
function addToCart(product,category){
  var ex=getCartItem(product.id,category);
  if(ex){ex.qty++;}else{cart.push({id:product.id,category:category,name:product.name,brand:product.brand,volume:product.volume,price:product.price,qty:1});}
  updateCartUI();showCartToast(product.name);
}
function removeFromCart(id,cat){var idx=cart.findIndex(function(i){return i.id===id&&i.category===cat;});if(idx!==-1)cart.splice(idx,1);updateCartUI();}
function changeQty(id,cat,delta){var item=getCartItem(id,cat);if(!item)return;item.qty=Math.max(1,item.qty+delta);updateCartUI();}
function getCartTotal(){return cart.reduce(function(s,i){return s+i.price*i.qty;},0);}
function getCartCount(){return cart.reduce(function(s,i){return s+i.qty;},0);}
/* CART UI */
function updateCartUI(){
  var countEl=document.getElementById('cartCount');
  var count=getCartCount();
  if(countEl){countEl.textContent=count;countEl.hidden=count===0;}
  renderCartItems();
}
function renderCartItems(){
  var listEl=document.getElementById('cartItemsList');
  var subtEl=document.getElementById('cartSubtotal');
  var emptyEl=document.getElementById('cartEmpty');
  var footEl=document.getElementById('cartFooter');
  if(!listEl)return;
  if(cart.length===0){listEl.innerHTML='';if(emptyEl)emptyEl.hidden=false;if(footEl)footEl.hidden=true;}
  else{
    if(emptyEl)emptyEl.hidden=true;if(footEl)footEl.hidden=false;
    listEl.innerHTML=cart.map(function(item){
      return '<div class="cart-item"><div class="cart-item-info"><span class="cart-item-brand">'+item.brand+'</span><span class="cart-item-name">'+item.name+'</span><span class="cart-item-volume">'+item.volume+'</span></div><div class="cart-item-controls"><button class="cart-qty-btn" onclick="changeQty('+item.id+',\''+item.category+'\',-1)">&#8722;</button><span class="cart-qty-value">'+item.qty+'</span><button class="cart-qty-btn" onclick="changeQty('+item.id+',\''+item.category+'\',1)">+</button></div><div class="cart-item-right"><span class="cart-item-price">'+formatLps(item.price*item.qty)+'</span><button class="cart-remove-btn" onclick="removeFromCart('+item.id+',\''+item.category+'\')" aria-label="Eliminar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div></div>';
    }).join('');
  }
  if(subtEl)subtEl.textContent=formatLps(getCartTotal());
}
function showCartToast(name){
  var t=document.getElementById('cartToast');if(!t)return;
  t.textContent='Anadido: "'+name+'"';t.classList.add('visible');
  clearTimeout(showCartToast._t);showCartToast._t=setTimeout(function(){t.classList.remove('visible');},2800);
}
function openCart(){
  var d=document.getElementById('cartDrawer'),o=document.getElementById('cartOverlay');
  if(d)d.classList.add('open');if(o)o.classList.add('visible');
  document.body.style.overflow='hidden';
}
function closeCart(){
  var d=document.getElementById('cartDrawer'),o=document.getElementById('cartOverlay');
  if(d)d.classList.remove('open');if(o)o.classList.remove('visible');
  document.body.style.overflow='';
}
function checkoutCart(){
  if(!cart.length)return;
  var msg='PEDIDO - Elite Parfum\n\n';
  cart.forEach(function(i){msg+='-'+i.name+' ('+i.brand+') | '+i.volume+' | x'+i.qty+' | '+formatLps(i.price)+'/u\n';});
  msg+='\nSUBTOTAL: '+formatLps(getCartTotal())+'\n\nPueden confirmar disponibilidad? Gracias!';
  window.open('https://wa.me/50432536018?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
}

/* CARD BUILDERS */
function buildBottleCard(product,category){
  var slug=product.slug||cleanSlug(product.name);
  var cardId=category+'-'+product.id;
  var waUrl=buildWAUrl(product.name,product.brand,product.volume,'full',product.price);
  var pData='{"id":'+product.id+',"name":"'+product.name.replace(/"/g,'&quot;')+'","brand":"'+product.brand+'","volume":"'+product.volume+'","price":'+product.price+'}';
  return '<article class="product-card" role="listitem" data-name="'+product.name.toLowerCase()+'" data-brand="'+product.brand.toLowerCase()+'" id="card-'+cardId+'"><span class="product-brand-badge">'+product.brand+'</span>'+buildCarousel(slug,category,cardId)+'<div class="card-body"><div class="card-header"><h3 class="card-name">'+product.name+'</h3><span class="card-volume">'+product.volume+' &middot; EDP/EDT</span></div><div class="card-price"><span class="card-price-currency">L</span><span class="card-price-value">'+product.price.toLocaleString('es-HN',{minimumFractionDigits:2})+'</span><span class="card-price-label">/ botella</span></div><div class="card-cta card-cta--dual"><button class="btn btn--add-cart" onclick=\'addToCart('+pData+',"'+category+'")\' aria-label="Anadir a la cesta"><svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>Anadir a la cesta</button><a href="'+waUrl+'" target="_blank" rel="noopener noreferrer" class="btn btn--wa-dark">'+WA_SVG+'Comprar</a></div></div></article>';
}
function buildDecantCard(product,category){
  var slug=product.slug||cleanSlug(product.name);
  var cardId=category+'-'+product.id;
  var w5=buildWAUrl(product.name,product.brand,product.volume,'5ml',product.price5);
  var w10=buildWAUrl(product.name,product.brand,product.volume,'10ml',product.price10);
  return '<article class="product-card" role="listitem" data-name="'+product.name.toLowerCase()+'" data-brand="'+product.brand.toLowerCase()+'" id="card-'+cardId+'"><span class="product-brand-badge">'+product.brand+'</span>'+buildCarousel(slug,category,cardId)+'<div class="card-body"><div class="card-header"><h3 class="card-name">'+product.name+'</h3><span class="card-volume">'+product.volume+' &middot; Decant / Tester</span></div><div class="card-decant-prices"><div class="decant-price-row"><span class="decant-size">5 ml</span><span class="decant-price"><span>L </span>'+product.price5.toLocaleString('es-HN',{minimumFractionDigits:2})+'</span></div><div class="decant-price-row"><span class="decant-size">10 ml</span><span class="decant-price"><span>L </span>'+product.price10.toLocaleString('es-HN',{minimumFractionDigits:2})+'</span></div></div><div class="card-cta card-cta--decant"><a href="'+w5+'" target="_blank" rel="noopener noreferrer" class="btn btn--wa-dark">'+WA_SVG+'5 ml</a><a href="'+w10+'" target="_blank" rel="noopener noreferrer" class="btn btn--wa-dark">'+WA_SVG+'10 ml</a></div></div></article>';
}
/* RENDER */
function renderGrid(gridId,products,builder,cat){var g=document.getElementById(gridId);if(!g)return;g.innerHTML=products.map(function(p){return builder(p,cat);}).join('');}
function renderAll(){
  renderGrid('grid-hombre',DB.hombre,buildBottleCard,'hombre');
  renderGrid('grid-mujer',DB.mujer,buildBottleCard,'mujer');
  renderGrid('grid-decants-hombre',DB.decants_hombre,buildDecantCard,'decants_hombre');
  renderGrid('grid-decants-mujer',DB.decants_mujer,buildDecantCard,'decants_mujer');
}

/* CAROUSEL CONTROLLER */
function initCarousels(){
  document.querySelectorAll('[data-carousel-id]').forEach(function(carousel){
    var track=carousel.querySelector('.carousel-track');
    var dots=carousel.querySelectorAll('.carousel-dot');
    var btnPrev=carousel.querySelector('.carousel-btn--prev');
    var btnNext=carousel.querySelector('.carousel-btn--next');
    var expand=carousel.querySelector('.carousel-expand');
    var slides=carousel.querySelectorAll('.carousel-slide');
    var total=slides.length;var current=0;var isAnim=false;
    function goTo(index){if(isAnim)return;isAnim=true;current=(index+total)%total;track.style.transform='translateX(-'+(current*100)+'%)';dots.forEach(function(d,i){d.classList.toggle('active',i===current);});setTimeout(function(){isAnim=false;},420);}
    btnPrev&&btnPrev.addEventListener('click',function(e){e.stopPropagation();goTo(current-1);});
    btnNext&&btnNext.addEventListener('click',function(e){e.stopPropagation();goTo(current+1);});
    dots.forEach(function(dot){dot.addEventListener('click',function(e){e.stopPropagation();goTo(parseInt(dot.dataset.index));});});
    var tx=0;
    carousel.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;},{passive:true});
    carousel.addEventListener('touchend',function(e){var d=tx-e.changedTouches[0].clientX;if(Math.abs(d)>40)goTo(d>0?current+1:current-1);},{passive:true});
    expand&&expand.addEventListener('click',function(e){e.stopPropagation();openLightbox(slides,current,carousel.dataset.carouselId);});
  });
}

/* LIGHTBOX */
var lightbox=document.getElementById('lightbox');
var lightboxOverlay=document.getElementById('lightboxOverlay');
var lightboxImg=document.getElementById('lightboxImg');
var lightboxCounter=document.getElementById('lightboxCounter');
var lightboxClose=document.getElementById('lightboxClose');
var lightboxPrev=document.getElementById('lightboxPrev');
var lightboxNext=document.getElementById('lightboxNext');
var lbSlides=[];var lbCurrent=0;
function openLightbox(slides,startIndex){
  lbSlides=Array.from(slides).map(function(s){var img=s.querySelector('img');return img?img.src:'';}).filter(Boolean);
  lbCurrent=startIndex;showLbSlide(lbCurrent);
  lightbox.hidden=false;lightboxOverlay.hidden=false;document.body.style.overflow='hidden';
  if(lightboxClose)lightboxClose.focus();
}
function closeLightbox(){lightbox.hidden=true;lightboxOverlay.hidden=true;document.body.style.overflow='';}
function showLbSlide(index){lbCurrent=(index+lbSlides.length)%lbSlides.length;lightboxImg.src=lbSlides[lbCurrent];lightboxImg.alt='Vista '+(lbCurrent+1);lightboxCounter.textContent=(lbCurrent+1)+' / '+lbSlides.length;}
lightboxClose&&lightboxClose.addEventListener('click',closeLightbox);
lightboxOverlay&&lightboxOverlay.addEventListener('click',closeLightbox);
lightboxPrev&&lightboxPrev.addEventListener('click',function(){showLbSlide(lbCurrent-1);});
lightboxNext&&lightboxNext.addEventListener('click',function(){showLbSlide(lbCurrent+1);});
document.addEventListener('keydown',function(e){if(lightbox.hidden)return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowLeft')showLbSlide(lbCurrent-1);if(e.key==='ArrowRight')showLbSlide(lbCurrent+1);});
/* SEARCH */
var searchInput=document.getElementById('searchInput');
var searchClear=document.getElementById('searchClear');
var searchInfo=document.getElementById('searchInfo');
var SECTIONS=[{gridId:'grid-hombre',noResultsId:'no-results-hombre'},{gridId:'grid-mujer',noResultsId:'no-results-mujer'},{gridId:'grid-decants-hombre',noResultsId:'no-results-decants-hombre'},{gridId:'grid-decants-mujer',noResultsId:'no-results-decants-mujer'}];
var searchTimer=null;
function filterCatalog(query){
  var q=query.trim().toLowerCase();var total=0;
  SECTIONS.forEach(function(s){
    var grid=document.getElementById(s.gridId);var nr=document.getElementById(s.noResultsId);if(!grid)return;
    var cards=grid.querySelectorAll('.product-card');var vis=0;
    cards.forEach(function(c){var m=!q||c.dataset.name.includes(q)||c.dataset.brand.includes(q);c.style.display=m?'':'none';if(m)vis++;});
    total+=vis;if(nr)nr.hidden=vis>0||!q;
  });
  if(searchInfo){searchInfo.textContent=q?total+' resultado'+(total!==1?'s':'')+' para "'+query+'"':'';}
  if(searchClear)searchClear.hidden=!q;
}
searchInput&&searchInput.addEventListener('input',function(){clearTimeout(searchTimer);searchTimer=setTimeout(function(){filterCatalog(searchInput.value);},180);});
searchClear&&searchClear.addEventListener('click',function(){searchInput.value='';filterCatalog('');searchInput.focus();});

/* STICKY TABS */
var tabBtns=document.querySelectorAll('.tab-btn');
function updateActiveTab(){
  var sy=window.scrollY+160;
  var ids=['hombre','mujer','decants-hombre','decants-mujer'];var active=ids[0];
  ids.forEach(function(id){var el=document.getElementById(id);if(el&&el.offsetTop<=sy)active=id;});
  tabBtns.forEach(function(b){b.classList.toggle('active',b.dataset.section===active);});
}

/* HEADER SCROLL */
var siteHeader=document.querySelector('.site-header');
var backToTopBtn=document.getElementById('backToTop');
function onScroll(){var sy=window.scrollY;if(siteHeader)siteHeader.classList.toggle('scrolled',sy>40);if(backToTopBtn)backToTopBtn.classList.toggle('visible',sy>500);updateActiveTab();}
window.addEventListener('scroll',onScroll,{passive:true});
backToTopBtn&&backToTopBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});

/* MOBILE MENU */
var hamburger=document.getElementById('hamburger');
var mobileDrawer=document.getElementById('mobileDrawer');
function closeMobileMenu(){if(mobileDrawer)mobileDrawer.classList.remove('open');if(hamburger)hamburger.setAttribute('aria-expanded','false');document.body.style.overflow='';}
hamburger&&hamburger.addEventListener('click',function(){var open=mobileDrawer.classList.toggle('open');hamburger.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':'';});
document.querySelectorAll('.mobile-nav-link').forEach(function(l){l.addEventListener('click',closeMobileMenu);});
document.addEventListener('click',function(e){if(hamburger&&!hamburger.contains(e.target)&&mobileDrawer&&!mobileDrawer.contains(e.target))closeMobileMenu();});

/* PARTICLES */
function initParticles(){
  var c=document.getElementById('heroBg');if(!c||window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var f=document.createDocumentFragment();
  for(var i=0;i<24;i++){var p=document.createElement('div');var sz=Math.random()*3+1;Object.assign(p.style,{position:'absolute',left:(Math.random()*100)+'%',top:(Math.random()*100)+'%',width:sz+'px',height:sz+'px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,200,220,'+(0.1+Math.random()*0.4)+') 0%,transparent 70%)',animation:'particleFloat '+(6+Math.random()*8)+'s ease-in-out '+(Math.random()*6)+'s infinite',pointerEvents:'none'});f.appendChild(p);}
  c.appendChild(f);
}

/* CARD OBSERVER */
function initCardObserver(){
  if(!('IntersectionObserver' in window))return;
  var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.style.animationPlayState='running';obs.unobserve(e.target);}});},{threshold:0.1});
  document.querySelectorAll('.product-card').forEach(function(c){c.style.animationPlayState='paused';obs.observe(c);});
}

/* FAQ ACCORDION */
function initFAQ(){
  document.querySelectorAll('.faq-question').forEach(function(btn){
    btn.addEventListener('click',function(){
      var item=btn.closest('.faq-item');var isOpen=item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(el){el.classList.remove('open');el.querySelector('.faq-question').setAttribute('aria-expanded','false');});
      if(!isOpen){item.classList.add('open');btn.setAttribute('aria-expanded','true');}
    });
  });
}

/* CART INIT */
function initCart(){
  var cb=document.getElementById('cartBtn');
  var co=document.getElementById('cartOverlay');
  var cc=document.getElementById('cartClose');
  if(cb)cb.addEventListener('click',openCart);
  if(co)co.addEventListener('click',closeCart);
  if(cc)cc.addEventListener('click',closeCart);
  document.addEventListener('keydown',function(e){var d=document.getElementById('cartDrawer');if(d&&d.classList.contains('open')&&e.key==='Escape')closeCart();});
  updateCartUI();
}

/* FOOTER YEAR */
var ye=document.getElementById('currentYear');if(ye)ye.textContent=new Date().getFullYear();

/* BOOTSTRAP */
function init(){renderAll();initCarousels();initParticles();initCardObserver();initFAQ();initCart();onScroll();}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}