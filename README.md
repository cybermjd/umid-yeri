# “Ümid Yeri” Xeyriyyə Cəmiyyəti İctimai Birliyi — Rəsmi İnternet Saytı

1997-ci ildən fəaliyyət göstərən **“Ümid Yeri” Uşaq Sığınacağı** üçün texniki tapşırığın bütün bəndlərinə tam uyğun hazırlanmış rəsmi veb-platforma və idarəetmə sistemi (CMS).

## Əsas İmkanlar
- **Dizayn və Rəng Sistemi:** Ağ (`#FFFFFF`), rəsmi qırmızı (`#C63337`) və açıq boz (`#F6F6F8`) üzərində qurulmuş təmiz, sadə, çevik (flexible) və bütün ekran ölçülərinə (mobil, planşet, noutbuk, masaüstü) uyğunlaşdırılmış müasir struktur.
- **Rəsmi Loqo və Real Vizual Materiallar:** Təmizlənmiş şəffaf rəsmi loqo və Binə qəsəbəsindəki sığınacağın sinif, kompüter otağı, xalçaçılıq/keramika emalatxanası, oyun otağı və yeməkxanasının real fotoları.
- **3 Dil Dəstəyi:** Azərbaycan (`AZ`), İngilis (`EN`) və Rus (`RU`) dillərində tam keçid.
- **Xüsusi İnteraktiv Kursor:** Masaüstü cihazlarda zərif, axıcı kursor effekti (sensor ekranlarda avtomatik olaraq standart rejimə keçir).
- **Bütün Rubrikalar və Xüsusi Bölmələr:**
  - *Ana səhifə*, *Haqqımızda* (Tarixçə, Missiya, Prinsiplər, Rəhbərlik, Hüquqi məlumatlar), *Fəaliyyətimiz* (8 istiqamət), *Layihələrimiz* (*Ümid Media* və *Ümid Məzunları* daxil olmaqla), *Nəticələrimiz*, *Tərəfdaşlarımız*, *Media* (Xəbərlər, Fotoqalereya, Video, Müsahibələr, Mətbuatda biz), *Sərbəst rubrikalar* (7 müəllif köşəsi), *Əlaqə*.
  - *Xüsusi bölmə — “Uşağın İnkişaf Yolu”*: 6 mərhələli interaktiv sosial iş modeli.
- **Onlayn Xidmətlər və Ayrıca Maliyyə Uçotu:**
  - *Onlayn İanə* (birdəfəlik və aylıq kart ödənişi + rəsmi qəbz nömrəsi).
  - *Onlayn Xeyriyyə Mağazası* (uşaqların əl işləri, səbət və sifariş rəsmiləşdirmə).
  - *“Mən Ümid Yeri Dostuyam”* canlı fərdiləşən dəstək kartı, *Könüllü ol* və *Tərəfdaşlıq* müraciət formaları.
  - *Aylıq və İllik Şəffaflıq Hesabatları* (PDF formatında birbaşa yükləmə).
- **Administrator Paneli (CMS):**
  - Giriş ünvanı: üst menyuda **CMS** düyməsi.
  - Giriş məlumatları: `admin@umidyeri.az` / `Umid2026!`
  - İmkanlar: Statistik göstəricilərin dəyişdirilməsi, 3 dildə xəbər əlavə edilməsi/silinməsi, layihələrin, mağaza məhsullarının və tərəfdaşların idarə olunması, ianə və mağaza sifarişlərinin **ayrıca uçotu**, daxil olan müraciətlərin idarə edilməsi və tam bazanın **JSON ehtiyat nüsxəsinin (Backup)** yüklənməsi.

## İşə salınma qaydası

```bash
npm install
npm run dev      # İnkişaf rejimi (0.0.0.0:5173)
npm run build    # İstehsalat (production) yığımı
npm start        # Express + API istehsalat serveri
```
