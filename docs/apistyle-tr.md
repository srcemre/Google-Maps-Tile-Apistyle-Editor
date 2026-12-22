# Google harita karolarında `apistyle`

**22 Aralık 2026 · 23 farklı x/y/z üçlüsü · 117 benzersiz stil isteği · 4 tekrar kontrolü**

Depo sürümü `3250eed`. Deneylerde editördeki 35 kimliğin 33’ü en az bir karoyu değiştirdi. Beş ek kimlikten üçü de etki gösterdi. `83`, `84`, `1061` ve `1062` için işlev belirlenemedi.

[Karşılaştırma sayfası](tile-experiments.html) · [Ölçümler ve iki görüntünün adresleri](apistyle-olcumler.csv)

## Nasıl okunur?

Bir karo, haritanın belirli yakınlaştırmadaki küçük bir görüntüsüdür. `z` yakınlaştırmayı, `x` sütunu, `y` satırı, `lyrs` harita katmanını seçer. `apistyle` bu görüntü çizilirken uygulanacak kuralları taşır. Örneğin `s.t:3|s.e:l|p.v:off` kuralında `3` yolları, `l` etiketleri seçer ve `off` bunları gizler. Bir kural içinde dikey çizgi, kurallar arasında virgül kullanılır.

Tablolardaki bağlantılar, yerel kopyada ilgili deneyi açar. **Fark**, 65.536 pikselden en az bir RGBA kanalı değişenlerin sayısıdır. Sıkıştırma ve kenar yumuşatma da bu sayıya dahildir. Bir nesnenin alanı olarak okunmamalıdır. **0** yalnızca o örnekte fark görülmediğini belirtir. İsimler gözleme dayalıdır ve Google'ın resmî sayısal kod listesi olarak kullanılmamalıdır.

## Editörde düzeltilmeye aday eşleşmeler

| Editörde görünen | Gözlem |
|---|---|
| `1298` Controlled Access | `785` kontrollü erişimli yol örneğini seçti. `1298` yapılı alanın zeminini, `1297` bina şekillerini boyadı. |
| `33` Attraction, `34` Business, `35` Government | Sırasıyla işletme, kamu kurumu ve eğitim kurumu örnekleri değişti. |
| `37` Place of Worship, `38` School | `37` turistik yer, `38` ibadethane örneğini seçti. |
| `1058` Airport, `1059` Bus, `1060` Rail | Otobüs `1058`, havalimanı `1059`, iskele `1060`, raylı sistem `1057`. |
| `83` Landcover, `84` Terrain | Arazi örtüsü için `1313`, standart haritadaki rölyef için `1314` sonuç verdi. |
| `y` Hybrid – No Style | Yol geometrisinin rengi değişti. Saf uydu katmanı `s` aynı kaldı. |
| Simplified seçeneği `p.v:s` gönderiyor | Etiketlerde açık yazım `p.v:simplified` etkili oldu. Kısa yazım sonuç vermedi. |

## Özellik kimlikleri · `s.t`

Her satırda `s.t:ID|s.e:a|p.c:#ffff00ff` ile seçilen öğeler parlak pembeye boyandı. **+** işareti o ID’nin editördeki hazır listede bulunmadığını gösterir. İlk bağlantı her kimlik için seçilen örnektir. Diğer denemeler ölçüm dosyasında yer alır.

### Genel

| ID | Seçilen öğe | Konum ve yakınlaştırma | Gözlem | Fark |
|---|---|---|---|---:|
| [0](tile-experiments.html#sf-0) | Tüm öğeler | San Francisco · Embarcadero · z14 | Zemin, su, yollar ve etiketler birlikte renklendi. Bazı simge ayrıntıları kaldı. | 64.923 |
| [6](tile-experiments.html#sf-6) | Su | San Francisco · Embarcadero · z14 | Körfez boyandı. İskeleler ve feribot çizgileri ayrı kaldı. | 20.483 |

### İdari

| ID | Seçilen öğe | Konum ve yakınlaştırma | Gözlem | Fark |
|---|---|---|---|---:|
| [1](tile-experiments.html#sf-1) | İdari öğeler | San Francisco · Embarcadero · z14 | Chinatown ve North Beach adları değişti. Bu karede 20 ile aynı sonuç çıktı. | 3.831 |
| [17](tile-experiments.html#eu-17) | Ülke | Batı Avrupa · z5 | Fransa ve İsviçre adlarıyla birlikte sınır çizgileri de etkilendi. | 9.447 |
| [18](tile-experiments.html#state-18) | Eyalet veya il | ABD · Orta eyaletler · z5 | Kansas, Oklahoma ve Missouri etiketleri ile kesikli sınırlar değişti. | 8.245 |
| [19](tile-experiments.html#eu-19) | Yerleşim | Batı Avrupa · z5 | Lyon ve Milano gibi şehir adları ve konum noktaları değişti. | 7.832 |
| [20](tile-experiments.html#sf-20) | Mahalle | San Francisco · Embarcadero · z14 | Chinatown etiketi değişti. Sokak adları kaldı. | 3.831 |
| [21](tile-experiments.html#homes-21) | Parsel ve numara | San Francisco · Helen Diller · z19 | Parktaki 646 numarası değişti. Daha yakında bazı parsel çizgileri de etkilendi. Her bina numarası değişmedi. | 266 |

### Zemin

| ID | Seçilen öğe | Konum ve yakınlaştırma | Gözlem | Fark |
|---|---|---|---|---:|
| [5](tile-experiments.html#sf-5) | Genel zemin | San Francisco · Embarcadero · z14 | Şehir zemini ve iskeleler boyandı. Su ve yollar ayrıştı. | 36.917 |
| [81](tile-experiments.html#block-81) | Yapılı çevre | San Francisco · Guerrero Street · z18 | Binalar ve aralarındaki zemin birlikte boyandı. | 54.256 |
| [1297](tile-experiments.html#block-1297) + | Bina şekilleri | San Francisco · Guerrero Street · z18 | Binaların taban şekilleri boyandı. Avlular ve yollar seçilmedi. | 34.681 |
| [1298](tile-experiments.html#block-1298) | Yapılı alan zemini | San Francisco · Guerrero Street · z18 | Binalar arasındaki boşluklar boyandı. Bina yüzeyleri ve yol gövdesi büyük ölçüde korundu. | 16.588 |
| [82](tile-experiments.html#alpsM-82) | Doğal alanlar | İsviçre · Grindelwald · z11 | Doğal örtü ve dağ yamaçlarındaki ton farkları birlikte değişti. | 63.980 |
| [1313](tile-experiments.html#alpsM-1313) | Doğal arazi örtüsü | İsviçre · Grindelwald · z11 | Geniş alanlar renklendi. Yamaçların ton farkları görünür kaldı. | 63.001 |
| [1314](tile-experiments.html#alpsM-1314) | Rölyef ve yamaç gölgeleri | İsviçre · Grindelwald · z11 | Yamaç desenleri seçildi. Aynı yerde p katmanında etki görülmedi. | 42.283 |
| [83](tile-experiments.html#alpsM-83) | İşlevi belirsiz | İsviçre · Grindelwald · z11 | Editörde Landcover yazıyor. Renk ve gizleme denemelerinde etki görülmedi. Örtü için 1313 sonuç verdi. | 0 |
| [84](tile-experiments.html#alpsM-84) | İşlevi belirsiz | İsviçre · Grindelwald · z11 | Editörde Terrain yazıyor. Renk ve gizleme denemelerinde etki görülmedi. Rölyef için 1314 sonuç verdi. | 0 |

### İlgi noktaları

| ID | Seçilen öğe | Konum ve yakınlaştırma | Gözlem | Fark |
|---|---|---|---|---:|
| [2](tile-experiments.html#sf-2) | İlgi noktaları | San Francisco · Embarcadero · z14 | Müze, simge yapılar ve park alanları aynı kurala yanıt verdi. | 11.281 |
| [33](tile-experiments.html#stadium-33) | İşletmeler | San Francisco · Oracle Park · z16 | Arsicault Bakery ve diğer işletme etiketleri değişti. Stadyum seçilmedi. | 2.671 |
| [34](tile-experiments.html#dc-34) | Kamu kurumları | Washington · Kongre Kütüphanesi · z15 | Kongre Kütüphanesi etiketi ve simgesi değişti. İki belediye binası örneğinde etki görülmedi. | 6.021 |
| [35](tile-experiments.html#school-35) | Eğitim kurumları | Cambridge · Harvard · z16 | Harvard Üniversitesi adı ve kampüs alanları değişti. | 26.301 |
| [36](tile-experiments.html#med-36) | Sağlık kuruluşları | Boston · Hastane bölgesi · z16 | Hastane alanı ve H simgesi değişti. | 14.258 |
| [37](tile-experiments.html#sf-37) | Turistik yerler | San Francisco · Embarcadero · z14 | Exploratorium adı ve simgesi değişti. Yakındaki Ferry Building aynı kaldı. | 3.391 |
| [38](tile-experiments.html#mosque-38) | İbadethaneler | İstanbul · Süleymaniye · z16 | Süleymaniye Camii adı ve simgesi değişti. | 5.816 |
| [39](tile-experiments.html#stadium-39) | Spor tesisleri | San Francisco · Oracle Park · z16 | Oracle Park stadyumunun adı, simgesi ve sahası değişti. | 4.654 |
| [40](tile-experiments.html#stadium-40) | Parklar | San Francisco · Oracle Park · z16 | China Basin Park ve kıyıdaki yeşil alanlar değişti. Adında Park geçen stadyum seçilmedi. | 5.343 |

### Yollar

| ID | Seçilen öğe | Konum ve yakınlaştırma | Gözlem | Fark |
|---|---|---|---|---:|
| [3](tile-experiments.html#sf-3) | Tüm yollar | San Francisco · Embarcadero · z14 | Ana caddeler ve ara sokaklar birlikte boyandı. | 23.522 |
| [49](tile-experiments.html#la-49) | Karayolları | Los Angeles · I-10 ve 110 · z14 | I-10 ve 110 ile bazı bağlantı kolları değişti. San Francisco’daki US 101 kesimi de seçildi. | 8.166 |
| [785](tile-experiments.html#la-785) + | Kontrollü erişimli yollar | Los Angeles · I-10 ve 110 · z14 | Ana otoyol gövdesi seçildi. 49 ile değişen bazı bağlantı kolları ve US 101 şehir kesimi değişmedi. | 7.990 |
| [50](tile-experiments.html#sf-50) | Ana caddeler | San Francisco · Embarcadero · z14 | Geniş ana güzergâhlar ve bazı cadde adları değişti. | 18.852 |
| [51](tile-experiments.html#sf-51) | Yerel yollar | San Francisco · Embarcadero · z14 | İnce sokak ağı seçildi. Ana caddeler ayrı kaldı. | 11.011 |

### Ulaşım

| ID | Seçilen öğe | Konum ve yakınlaştırma | Gözlem | Fark |
|---|---|---|---|---:|
| [4](tile-experiments.html#istanbul-4) | Toplu taşıma | İstanbul · Karaköy · z16 | Karaköy’de hat, istasyon ve iskele birlikte değişti. | 5.856 |
| [65](tile-experiments.html#sf-65) | Ulaşım hatları | San Francisco · Embarcadero · z14 | Körfezdeki kesikli feribot rotaları ve şehir içi hat çizgileri değişti. | 6.961 |
| [66](tile-experiments.html#istanbul-66) | İstasyon ve duraklar | İstanbul · Karaköy · z16 | Karaköy istasyon etiketi ile iskele simgesi birlikte değişti. | 3.656 |
| [1057](tile-experiments.html#tokyo-1057) + | Raylı sistem istasyonları | Tokyo İstasyonu · z15 | Tokyo ve New York’ta istasyon adları ve simgeleri değişti. Karaköy’de aynı etki görülmedi. | 8.873 |
| [1058](tile-experiments.html#bus-1058) | Otobüs durakları | San Francisco · Market Street · z17 | Market Street çevresindeki otobüs simgeleri değişti. Raylı sistem simgesi kaldı. | 3.413 |
| [1059](tile-experiments.html#sfo-1059) | Havalimanları | San Francisco Havalimanı · z13 | Havalimanı zemini ve simgesi değişti. Aynı karede 1058 etkisizdi. | 16.293 |
| [1060](tile-experiments.html#istanbul-1060) | Vapur ve feribot iskeleleri | İstanbul · Karaköy · z16 | Karaköy kıyısındaki vapur simgesi tek başına değişti. | 1.229 |
| [1061](tile-experiments.html#istanbul-1061) + | İşlevi belirsiz | İstanbul · Karaköy · z16 | Ek deneme. Karaköy örneğinde fark görülmedi. | 0 |
| [1062](tile-experiments.html#istanbul-1062) + | İşlevi belirsiz | İstanbul · Karaköy · z16 | Ek deneme. Karaköy örneğinde fark görülmedi. | 0 |

## Aynı konumda ayrışan kimlikler

- [Guerrero Street’te binalar](tile-experiments.html#block-1297) ve [binaların arasındaki zemin](tile-experiments.html#block-1298) farklı yüzeyleri seçti. [Civic Center’da bina](tile-experiments.html#gov-1297) ve [zemin](tile-experiments.html#gov-1298) karşılaştırması da bunu destekledi. `1298` için en dar güvenli yorum, bina dışında görünen yapılı alan zeminidir. Altta kalan yüzeyin tamamını yalnızca çıktıdan belirleyemiyoruz.
- [US 101’in şehir içi bölümü](tile-experiments.html#civic-49) `49` ile değişti. [Aynı yer](tile-experiments.html#civic-785) `785` ile değişmedi. Los Angeles’ta ise ikisi de ana otoyolu seçti.
- Grindelwald’da [örtüyü gizlemek](tile-experiments.html#alpsMH-1313) yamaç desenlerini bıraktı. [Rölyefi gizlemek](tile-experiments.html#alpsMH-1314) deseni kaldırdı. `1314` için [standart haritada](tile-experiments.html#alpsM-1314) 42.283 piksel, [arazi katmanında](tile-experiments.html#alps-1314) 0 piksel değişti. `83` ve `84` için hem `m` hem `p` üzerinde renk ve gizleme sonucu sıfırdı.
- [Karaköy’de](tile-experiments.html#istanbul-1057) `1057` etkisiz kaldı. [Tokyo’da](tile-experiments.html#tokyo-1057) ve [Grand Central’da](tile-experiments.html#nyc-1057) aynı ID istasyon etiketlerini değiştirdi. Tek karodaki sıfır sonuçtan geçersiz ID çıkarımı yapılamaz.
- Onaltılık gösterimde birkaç dal tutarlı bir örüntü izliyor. `3 → 49 → 785` dizisi `0x3 → 0x31 → 0x311`, `5 → 81 → 1297` dizisi `0x5 → 0x51 → 0x511`. Bu örüntü aday üretmeye yarar. Bir koda isim vermek için görsel kanıt gerekir.

## Görüntünün hangi bölümü değişiyor? · `s.e`

San Francisco, `m`, `x=2621, y=6331, z=14`. Her renk denemesi `s.t:0|s.e:ELEMAN|p.c:#ffff00ff` biçiminde.

| Eleman | Gözlem | Fark |
|---|---|---:|
| [a](tile-experiments.html#sf-0) | Geometri ve etiketler birlikte | 64.923 |
| [g](tile-experiments.html#element-g) | Geometri, yazılar ve simgeler korunuyor | 63.549 |
| [g.f](tile-experiments.html#element-g.f) | Geometrinin iç dolgusu | 63.508 |
| [g.s](tile-experiments.html#element-g.s) | Özellikle yolların dış çizgileri | 12.584 |
| [l](tile-experiments.html#element-l) | Metin ve simgeler | 11.948 |
| [l.i](tile-experiments.html#element-l.i) | Simgelerin renklendirilebilen bölümleri | 3.207 |
| [l.t](tile-experiments.html#element-l.t) | Yazı ve çevresi | 10.266 |
| [l.t.f](tile-experiments.html#element-l.t.f) | Harflerin iç dolgusu | 4.961 |
| [l.t.s](tile-experiments.html#element-l.t.s) | Harflerin kenar çizgisi | 10.120 |

`p.v:off` ile [simgeleri](tile-experiments.html#hidden-l.i), [metinleri](tile-experiments.html#hidden-l.t) veya [bütün etiketleri](tile-experiments.html#hidden-l) gizlemek farklı sonuçlar verdi. Etiket yerleşimi de değişebildi. Örneğin simgeler gizlenince Clay St yazısı belirdi.

## Stil parametreleri · `p.*`

Aynı San Francisco karosunda ilk satırlarda su geometrisi (`s.t:6|s.e:g`), kalınlıkta yol geometrisi, son iki satırda tüm etiketler hedeflendi.

| Kural parçası | Gözlem | Fark |
|---|---|---:|
| [p.c:#ff00ff](tile-experiments.html#style-c-hexff00ff) | Altı basamaklı pembe | 20.483 |
| [p.c:#ffff00ff](tile-experiments.html#style-c-hexffff00ff) | Tam opak pembe. Altı basamaklı örnekle piksel piksel aynı | 20.483 |
| [p.c:#80ff00ff](tile-experiments.html#alpha-hex80ff00ff) | Yarı saydam pembe | 20.395 |
| [p.c:#00ff00ff](tile-experiments.html#alpha-hex00ff00ff) | Tam saydam. Bu örnekte gizlemeyle aynı | 22.635 |
| [p.s:-100](tile-experiments.html#style-s--100) | Doygunluk sıfıra indi, su gri oldu | 22.306 |
| [p.l:-60](tile-experiments.html#style-l--60) | Açıklık azaldı, su koyulaştı | 20.065 |
| [p.h:#ff0000](tile-experiments.html#style-h-hexff0000) | Renk tonu kırmızıya kaydı | 20.359 |
| [p.il:true](tile-experiments.html#style-il-true) | Açıklık tersine döndü | 19.435 |
| [p.g:2](tile-experiments.html#style-g-2) | Gama değişti, su açıldı | 19.628 |
| [p.v:off](tile-experiments.html#style-v-off) | Su dolgusu gizlendi | 22.635 |
| [p.w:6](tile-experiments.html#weight-6) | Yol çizgileri kalınlaştı | 39.226 |
| [p.v:s](tile-experiments.html#simple-s) | Etiketlerde etki görülmedi | 0 |
| [p.v:simplified](tile-experiments.html#simple-simplified) | Etiket görünümü değişti | 11.179 |

Sekiz haneli değerler bu örneklerde `#AARRGGBB` düzenine uydu. Editördeki CSS önizlemesi sekiz haneli değeri `#RRGGBBAA` olarak gösterebilir. Su geometrisinde `s` ve `simplified` görünürlük değerlerinin ikisi de etkisizdi.

## Katmanlar · `lyrs`

Aynı kıyı karosunda her katman kendi stilsiz görüntüsüyle karşılaştırıldı. Deney kuralı `s.t:3|s.e:g|p.c:#ffff00ff`.

| Katman | Gözlem | Fark |
|---|---|---:|
| [m](tile-experiments.html#lyrm-3) | Standart haritada yollar boyandı | 22.645 |
| [p](tile-experiments.html#lyrp-3) | Arazi üstündeki yollar boyandı | 60.816 |
| [r](tile-experiments.html#lyrr-3) | Bu karede hem referans hem sonuç m ile aynı | 22.645 |
| [h](tile-experiments.html#lyrh-3) | Saydam katmanda yollar boyandı. İsimler ve simgeler de mevcut | 20.670 |
| [y](tile-experiments.html#lyry-3) | Uydu görüntüsü üzerindeki yollar boyandı | 61.277 |
| [s](tile-experiments.html#lyrs-3) | Saf uydu görüntüsü aynı kaldı | 0 |

## Yeniden deneme ve sınırlamalar

1. [Ölçüm dosyasında](apistyle-olcumler.csv) bir satır seç. `reference_url` stilsiz karoyu, `test_url` aynı karonun tek kurallı sürümünü açar. Editörün [Generated URL alanı](../assets/js/main.js#L123) her zaman `16515/11970/15` örneğini kullandığı için bu testlerin koordinatlarını takip etmez.
2. Her iki görüntüyü 256 × 256 RGBA olarak aç. Her piksel için dört kanalın mutlak farklarının en büyüğünü hesapla. `changed_px` bu farkın sıfırdan büyük olduğu, `delta32_px` en az 32 olduğu piksel sayısıdır. Özellikle JPEG karolarda bir renklendirme çevredeki küçük ton farklarına da yol açabilir.
3. SHA-256 değerleri dosya baytlarından değil, Pillow 13.0.0 ile çözülen RGBA piksellerinin satır sırasındaki ham baytlarından hesaplandı. Dört boş stil satırı aynı adresin iki isteğini karşılaştırır. San Francisco kıyısı, Guerrero Street, Karaköy ve Grindelwald tekrarlarında fark sıfırdı. Aynı URL ile aynı sonucu veren yinelenen stil deneyleri bir kez sayıldı.
4. Karşılaştırma sayfası seçilen görüntüleri Google’dan yeniden ister. Ölçüm değerleri 22 Aralık 2026 tarihine aittir. Sunucu, dil, bölge, harita verisi ve stil sürümü değiştiğinde yeni görüntüler farklı olabilir. Depoda harita görüntüsü saklanmaz.

## Başvurular

[Google’ın karo koordinatları](https://developers.google.com/maps/documentation/javascript/coordinates) konum sistemini, [Map Tiles API stil belgesi](https://developers.google.com/maps/documentation/tile/style-reference) JSON tarafındaki kategori ve eleman adlarını açıklar. Projenin [kullandığı adres](../assets/js/core/MapController.js) `mt0.google.com/vt/` üzerindedir. Bu adresteki sayısal `apistyle` kodları için [topluluk eşleştirmeleri](https://stackoverflow.com/questions/29692737/customizing-google-map-tile-server-url) başlangıç hipotezi olarak kullanıldı. Tablolar yukarıdaki deneylerin sonuçlarıdır.
