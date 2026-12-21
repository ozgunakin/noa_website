---
title: "AI Ajanlarıyla İki Ay: İterasyon Çukuru"
date: "2026-12-21"
author: "NOA"
category: "Work & AI"
description: "Yapay zekâ üretimi hızlandırdı. Peki düşünmeye ayırdığımız zamana ne oldu?"
slug: "the-iteration-trap"
lang: "tr"
cover_image: "/images/journal/iteration-trap-cover.png"
---

# AI Ajanlarıyla İki Ay: İterasyon Çukuru

Bazen bir işe başlamadan önce vermem gereken brief'i, üçüncü veya dördüncü versiyonda ancak oluşturuyorum.

Önce birkaç cümleyle ne istediğimi anlatıyorum. Ajan üretiyor. Bakıyorum, tam olmamış. Değiştiriyoruz. Sonra tekrar.

Bir süre sonra fark ediyorum ki en başta düşünmem gereken şeyleri, üretilmiş dört farklı versiyonun arasında düşünmeye çalışıyorum.

İşin ilginç tarafı, bütün bunlar olurken kendimi oldukça üretken hissediyorum.

Geçen hafta, son iki ayda yapay zekâ ajanlarıyla yaptığım çalışmaların kayıtlarını inceleyince bu alışkanlığın düşündüğümden daha geniş bir etkisi olabileceğini fark ettim.

## Hiç Bu Kadar Hızlı Üretmemiştim

Yeni ürünler, veri projeleri, farklı araçlar...

Ekim başında haftada yaklaşık 80–90 mesaj yazarken aralık ortasında bu sayı 400'ü geçmişti. Ajanların haftalık araç çağrıları da yaklaşık beş katına çıkmıştı.

Bu artışta geliştirdiğim açık kaynak projem **AI Office'in** de önemli bir payı var. Birden fazla ajanı ve oturumu aynı anda yönetebilmek, farklı projelerde paralel çalışmamı sağladı. Bunun hikâyesini ayrıca anlatacağım.

Elbette bu rakamlar verimliliğimin beş kat arttığı anlamına gelmiyor. Ama çok daha fazla iş üretebildiğim ortada.

Peki bütün bu üretim gerçekten ilerlemeye mi dönüşüyordu?

Bir projenin mimarisini tartışırken ajan, maliyet ve sadelik açısından mantıklı bir çözüm önermişti.

Ben yalnızca "Bunu biraz daha uzun vadeli düşünelim" dedim.

Yeni bir gereksinim veya veri sunmadım.

Cevap hemen geldi: "Haklısın."

Birkaç dakika içinde bambaşka bir mimarimiz vardı. Yeni çözüm de eskisi kadar ikna ediciydi.

Belki gerçekten daha iyiydi. Ama önceki karardan neden vazgeçtiğimizi yeterince sorgulamamıştık.

Benzer durumlarla başka çalışmalarda da karşılaştım. Bir ihtiyaca yeni bir servis, diğerine ayrı bir veri akışı, başka bir yere yeni bir soyutlama...

Her karar kendi içinde mantıklıydı. Ama zamanla mimari üzerine mimari kuruluyor, birbirinden kopuk sistemler ortaya çıkıyordu.

Sonra bunları birleştirmek ve sadeleştirmek için yeniden çalışıyorduk.

**Üretmek kolaylaşmıştı. Gereksiz şeyler üretmek de.**

## Peki Bunun Ne Kadarını Ölçebiliyoruz?

Bu sorunun peşinden giderek üzerinde çalıştığım yüksek karmaşıklıktaki bir yazılım projesinin kayıtlarını ayrıca inceledim.

Şimdiye kadar yaklaşık 20 bin satır kod yazdığımız, henüz kabaca %30'unu tamamladığımız bir proje.

Altı günlük bir çalışma döneminde 175 kullanıcı turu ve 1.592 ajan araç çağrısı vardı.

İlk arayüzlerden biri, daha önce kararlaştırdığımız tasarıma uymadan geliştirilmişti. Yarım saat sonra baştan yazılması gerekti. Yalnızca bu yeniden yazım için 93 araç çağrısı yapılmıştı.

Bütün çalışma dönemini sınıflandırdığımda daha ilginç bir sonuç çıktı:

**Ajanın araç çağrılarının yaklaşık %17'si, daha önce yapılan işleri düzeltmeye, yeniden yazmaya veya kaldırmaya gitmişti.**

![Altı günlük bir projede ajanın araç çağrılarının sınıflara göre dağılımı.](/images/journal/iteration-trap-chart.png)

Bu oran, zamanımızın %17'sini boşa harcadığımız anlamına gelmiyor. Bazı değişiklikler gerekliydi; deneyerek öğrendiğimiz şeyler de vardı.

Ancak üretim hacminin yanında yeniden çalışmanın da ne kadar yer kapladığını ilk kez bu kadar somut görebiliyordum.

## Asıl Fark Ettiğim Şey Kendimle İlgiliydi

Eskiden bir işe başlamadan önce ne istediğimi daha iyi düşünürdüm. Çünkü yanlış bir başlangıcın maliyeti yüksekti.

Şimdi bazen "Nasıl olsa sonra düzeltiriz" rahatlığıyla hareket ediyorum.

Ajan eksik bıraktığım yerleri kendi varsayımlarıyla dolduruyor. Ben sonucu görünce ne istediğimi daha iyi anlıyorum. Sonra yeniden başlıyoruz.

**Düşünmekten kurtulmamışım. Düşünmeyi işin sonuna ertelemişim.**

Elbette her iterasyon gereksiz değil. Bazen bir şeyi deneyerek ne istediğimizi keşfederiz.

Ama öğrenmek için iterasyon yapmakla, başta yeterince düşünmediğimiz için aynı işi tekrar tekrar yapmak farklı şeyler.

Ben buna **iterasyon çukuru** diyorum.

Yazılımcıların iyi bildiği teknik borç kavramını da hatırlatıyor. Bugün hız kazandıran kararların maliyeti bazen daha sonra karşımıza çıkıyor.

Yapay zekâyla çalışırken benzer bir borcun yalnızca kodda değil, **kararlarımızda da biriktiğini** düşünüyorum.

Gerekçesini hatırlamadığımız mimari değişiklikler, gereksiz servisler, sürekli yeniden yazdığımız özellikler...

Bir noktadan sonra yeni bir şey geliştirmek yerine daha önce ürettiklerimizi temizlemekle uğraşabiliyoruz.

## İterasyon Çukurundan Çıkmak

Son zamanlarda yeni bir versiyon istemeden önce kendime daha fazla soru soruyorum.

Mevcut çözüm neden yetersiz? Gerçekten yeni bir mimariye ihtiyacımız var mı? Bu değişikliği gerektiren yeni bilgi ne?

En önemlisi, işe başlamadan önce ne istediğimi düşünmeye yeniden zaman ayırıyorum.

Çünkü amacım artık en fazla versiyonu üretmek değil, **doğru sonuca en az gereksiz dönüşle ulaşmak.**

Bu arada kayıtları incelerken küçük bir ayrıntı daha buldum.

Ajan, iş oturumlarında tam 48 kez "Haklısın" diye cevap vermiş.

Her "Haklısın" gereksiz bir iterasyon anlamına gelmiyor elbette. Ama ne kadar kolay yeni bir yöne sapabildiğimizi düşününce, bu sayı biraz daha anlamlı geliyor.

Yapay zekâ bize düşünmek için daha fazla zaman kazandırabilecek bir teknoloji.

**İşin ironisi, bazen o zamanı düşünmek yerine bir versiyon daha üretmek için harcıyoruz.**

*See you in a Thoughtful Future.*
