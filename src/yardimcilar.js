// API'den gelen kayıttan bilgileri güvenli şekilde alan küçük fonksiyonlar
export const adiGetir = (kayit) => kayit.knownName?.en ?? kayit.orgName?.en ?? 'Bilinmiyor';

export const yiliGetir = (kayit) => kayit.nobelPrizes?.[0]?.awardYear ?? '-';

export const ulkeGetir = (kayit) => kayit.birth?.place?.country?.en ?? 'Bilinmiyor';

// Metindeki <i> gibi HTML etiketlerini siler
export const htmlTemizle = (metin) => (metin ?? '').replace(/<[^>]+>/g, '');