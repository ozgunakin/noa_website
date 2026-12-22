---
title: "AI Ajanlarıyla İki Ay: İterasyon Çukuru"
date: "2026-12-21"
author: "NOA"
category: "Work & AI"
description: "Yapay zekâ üretimi hızlandırdı. Peki düşünmeye ayırdığımız zamana ne oldu?"
slug: "the-iteration-pit"
lang: "tr"
cover_image: "/images/journal/iteration-trap-cover.png"
---

# AI Ajanlarıyla İki Ay: İterasyon Çukuru

Bazen bir işe başlamadan önce vermem gereken brief'i, üçüncü veya dördüncü versiyonda ancak oluşturuyorum.

Önce birkaç cümleyle ne istediğimi anlatıyorum. Ajan üretiyor. Bakıyorum, tam olmamış. Değiştiriyoruz. Sonra tekrar.

Bir süre sonra fark ediyorum ki en başta düşünmem gereken şeyleri, üretilmiş dört farklı versiyonun arasında düşünmeye çalışıyorum.

**İşin ilginç tarafı, bütün bunlar olurken kendimi oldukça üretken hissediyorum.**

Geçen hafta, son iki ayda AI ajanlarıyla yaptığım çalışmaların kayıtlarını inceleyince bunun yalnızca bir his olmadığını fark ettim.

## Hiç Bu Kadar Hızlı Üretmemiştim

Ekim başında haftada yaklaşık 80–90 mesaj yazarken aralık ortasında 400'ü geçmiştim. Ajanların haftalık araç çağrıları da yaklaşık beş katına çıkmıştı.

Bu artışta geliştirdiğim açık kaynak projem **AI Office'in** de önemli payı var. Birden fazla ajanı ve oturumu paralel yönetmek çalışma biçimimi değiştirdi. Onun hikâyesini ayrıca anlatacağım.

Ama üretim kapasitemin artması, aynı oranda verimli olduğum anlamına gelmiyordu.

Bir projenin mimarisini tartışırken ajan, maliyet ve sadelik açısından mantıklı bir çözüm önerdi.

Ben yalnızca "Bunu biraz daha uzun vadeli düşünelim" dedim. Yeni bir veri veya ihtiyaç sunmadım.

"Haklısın."

Birkaç dakika içinde bambaşka bir mimarimiz vardı. Yeni çözüm de eskisi kadar ikna ediciydi.

Belki daha iyiydi. Ama **önceki karardan neden vazgeçtiğimizi sorgulamamıştık.**

Başka projelerde de benzer şeyler yaşandı. Yeni servisler, ayrı veri akışları, birbirinden kopuk sistemler...

Her karar tek başına mantıklıydı. Ama bir süre sonra mimari üzerine mimari ekleniyor, sonra bunları sadeleştirmek için yeniden çalışıyorduk.

**Üretmek kolaylaşmıştı. Gereksiz şeyler üretmek de.**

## Bunun Ne Kadarını Ölçebiliyoruz?

Üzerinde çalıştığım yüksek karmaşıklıktaki bir yazılım projesinin kayıtlarını ayrıca analiz ettim.

Yaklaşık 20 bin satır kod yazılmış, henüz %30'u tamamlanmış bir proje.

Altı günlük çalışma döneminde **1.592 araç çağrısının %16,8'i**, önceki işleri düzeltmeye, yeniden yazmaya veya kaldırmaya ayrılmıştı.

İlk arayüzlerden biri, önceden belirlediğimiz tasarıma uymadığı için yarım saat sonra baştan yazılmıştı. Yalnızca bu değişiklik 93 araç çağrısı gerektirmişti.

![Altı günlük bir projede ajanın araç çağrılarının sınıflara göre dağılımı.](/images/journal/iteration-trap-chart.png)

Bu, zamanın %17'sinin boşa gittiği anlamına gelmiyor. Bazı değişiklikler gerekliydi. Ama yeniden çalışmanın, artan üretimin içinde ne kadar kolay görünmez hâle gelebildiğini gösteriyor.

## Asıl Değişen Benim Çalışma Biçimimdi

Eskiden yanlış bir başlangıcın maliyeti yüksekti. Bu yüzden ne istediğimi daha iyi düşünürdüm.

Şimdi bazen "Nasıl olsa sonra düzeltiriz" diyerek eksik bir brief veriyorum. Ajan boşlukları kendi varsayımlarıyla dolduruyor, ben sonucu görünce ne istediğimi daha iyi anlıyorum.

**Düşünmekten kurtulmamışım. Düşünmeyi işin sonuna ertelemişim.**

Elbette deneyerek öğrenmek değerli. Ama öğrenmek için iterasyon yapmakla, düşünmeyi ertelediğimiz için aynı işi tekrar tekrar yapmak farklı şeyler.

Ben buna **İterasyon Çukuru** diyorum. AI ile çalışırken kendimi sık sık bu çukurda buluyorum: yeni bir versiyon üretmek kolaylaştıkça, bazen durup neyi neden değiştirdiğimi düşünmeyi erteliyorum.

Yazılımda teknik borç nasıl birikiyorsa, AI ile çalışırken de kararlarımızda benzer bir borç birikebiliyor. Gerekçesi unutulan mimari değişiklikler ve gereksiz sistemler, sonradan yeniden çalışma olarak karşımıza çıkıyor.

## İterasyon Çukuru'ndan Çıkmak

Artık yeni bir versiyon istemeden önce daha fazla sorgulamaya çalışıyorum: Mevcut çözüm neden yetersiz? Gerçekten değiştirmemiz gerekiyor mu? Bu değişikliği gerektiren yeni bilgi ne?

En önemlisi, işe başlamadan önce doğru brief'i hazırlamaya daha fazla zaman ayırıyorum.

Amacım en fazla versiyonu üretmek değil, **doğru sonuca en az gereksiz dönüşle ulaşmak.**

Bu arada kayıtlarda küçük bir ayrıntı daha vardı.

Ajan, iş oturumlarında **48 kez "Haklısın"** demişti.

Her "Haklısın" gereksiz bir iterasyon demek değil. Ama görünüşe göre İterasyon Çukuru'ndan çıkmak, onun hakkında yazmaktan biraz daha zor.

Yapay zekâ bize düşünmek için daha fazla zaman kazandırabilecek bir teknoloji.

**İşin ironisi, bazen o zamanı düşünmek yerine bir versiyon daha üretmek için harcıyoruz.**

*See you in a Thoughtful Future.*
