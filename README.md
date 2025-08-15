# RoadSports - Canlı Futbol Yayın Uygulaması

Modern ve profesyonel futbol canlı yayın uygulaması. Admin paneli ile kanal yönetimi, Video.js player ve mobil uyumlu tasarım.

## Özellikler

- 🎥 **Video.js Player**: Profesyonel video oynatıcı
- 🔧 **Admin Paneli**: Kanal yönetimi ve düzenleme
- 📱 **Mobil Uyumlu**: Responsive tasarım
- 🎨 **Modern UI**: Gradient tasarım ve animasyonlar
- 🔒 **Güvenli**: Admin paneli şifre korumalı
- 📊 **Veritabanı**: MySQL entegrasyonu
- ⚡ **Hızlı**: React + TypeScript + Vite

## Kurulum

### 1. Dosyaları Sunucuya Yükleyin
Tüm dosyaları hosting sunucunuzun web dizinine yükleyin.

### 2. Veritabanı Kurulumu
- Uygulamayı ilk açtığınızda kurulum sayfası görünecek
- SQL dosyasını indirin ve MySQL sunucunuzda çalıştırın
- Veritabanı bilgilerinizi girin

### 3. Admin Paneli
- Varsayılan admin şifresi: `taha7171`
- `/admin` adresinden admin paneline erişin
- Kanalları ekleyin, düzenleyin ve yönetin

## Kullanım

### Ana Sayfa
- Tüm canlı yayın kanalları listelenir
- Takım bilgileri, maç saatleri görüntülenir
- Kanallara tıklayarak yayını izleyin

### Admin Paneli
- Yeni kanal ekleme
- Mevcut kanalları düzenleme
- Kanal silme
- Takım logoları ve bilgileri güncelleme
- M3U8 yayın linklerini yönetme

### Kanal Sayfası
- Video.js ile profesyonel oynatıcı
- Tam ekran desteği
- Ses kontrolü
- Takım bilgileri ve maç detayları

## Teknik Özellikler

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Router**: React Router v6
- **Icons**: Lucide React
- **Video Player**: Video.js uyumlu
- **Database**: MySQL
- **Build Tool**: Vite

## Veritabanı Şeması

```sql
-- Kanallar tablosu
CREATE TABLE channels (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    stream_url TEXT NOT NULL,
    image_url TEXT,
    home_team_name VARCHAR(255) NOT NULL,
    home_team_logo TEXT,
    away_team_name VARCHAR(255) NOT NULL,
    away_team_logo TEXT,
    match_time TIME NOT NULL,
    match_date DATE NOT NULL,
    is_live BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Admin ayarları tablosu
CREATE TABLE admin_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(255) UNIQUE NOT NULL,
    setting_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Güvenlik

- Admin paneli şifre korumalı
- SQL injection koruması
- XSS koruması
- Güvenli dosya yükleme

## Destek

Herhangi bir sorun yaşarsanız:
1. Veritabanı bağlantısını kontrol edin
2. Dosya izinlerini kontrol edin
3. Browser console'da hata mesajlarını kontrol edin

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.