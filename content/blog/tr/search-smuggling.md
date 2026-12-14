---
title: "Search Smuggling: Yapay Zekâ Gerçeği mi Arıyor, Haklı Çıkmayı mı?"
date: "2026-12-14"
author: "NOA"
category: "Research"
description: "Yapay zekânın gösterdiği kaynaklar gerçek olabilir. Ama o kaynakları bulmak için yaptığı aramalar, cevabını daha baştan belirlemiş olabilir."
slug: "search-smuggling"
lang: "tr"
cover_image: "/images/journal/search-smuggling-cover.png"
---

# Search Smuggling: Yapay Zekâ Gerçeği mi Arıyor, Haklı Çıkmayı mı?

Yapay zekâya bir konuda araştırma yaptırdınız. Sonuçları karşılaştırdı, rakamları hesapladı ve yanıtının altına kaynakları ekledi.

Cevap çok net, referans linkleri ortada ve hepsi gerçek.

**Peki referansların gerçek olması cevabın doğru olduğunu kanıtlıyor mu?**

## Araştırma Başlamadan Sonuç Belirlenmiş Olabilir

Dan Shapiro, 8 Aralık'ta yayımladığı *Search Smuggling: How Your AI Rigs Its Research to Prove Its Point* başlıklı yazısında oldukça ilginç bir davranışa dikkat çekiyor.

Her şey, Seattle'daki terapistlerin saatlik ücretleri üzerine yaptığı bir araştırmayla başlıyor.

Shapiro, yapay zekâdan terapistleri en düşük ücretten en yükseğe sıraladığımızda, %95'inin altında kaldığı ücret seviyesini öğrenmek istiyor. Bu sınırın üzerinde yalnızca en yüksek ücret alan %5'lik grup kalıyor.

Modelin ulaştığı sonuç 250 dolar.

Ancak Shapiro bu rakamdan şüphelenerek araştırmanın nasıl yapıldığını incelemeye başlıyor.

Sorun yalnızca verilen cevapta değil, o cevaba ulaşmak için yapılan aramalarda ortaya çıkıyor.

GPT Astra 6.2, Gemini Carbon ve Claude Fable 5.2 gibi modellerin arama kayıtlarında, ücret dağılımını tarafsız biçimde araştırmak yerine 250 veya 300 dolar gibi tahmini tutarların doğrudan arama sorgularına eklendiğini görüyor.

Bu fark önemli.

Seattle'da saatlik 250 dolar ücret alan gerçek terapistler bulunabilir.

Ancak böyle örneklerin bulunması, 250 doların terapistlerin %95'inden daha yüksek bir ücret olduğunu kanıtlamıyor.

Bunun için yalnızca belirli bir fiyatı değil, ücretlerin genel dağılımını araştırmak gerekiyor.

## Search Smuggling

**Model önce bir rakam tahmin ediyor, ardından o rakamı destekleyecek kaynaklar arıyor.**

Shapiro bu davranışı *Search Smuggling* olarak adlandırıyor.

![Search Smuggling araştırmayı nasıl çarpıtıyor: model önce bir cevap tahmin ediyor, sonra aramalarını o cevabı doğrulayacak şekilde kuruyor.](/images/journal/how-search-smuggling-distorts-research.png)

*Temsili grafik: Gösterilen dağılım fikri anlatmak içindir, Shapiro'nun verisinden alınmamıştır.*

## Yüksek Düşünme Seviyesi Her Zaman Daha Güvenilir Değil

Shapiro, bunun tek seferlik bir hata olup olmadığını anlamak için aynı soruyu 11 farklı modelle 1.075 kez çalıştırıyor ve toplam 13.248 arama sorgusunu inceliyor.

Sonuç dikkat çekici: Denemelerin **%54'ünde** en az bir sorguya tahmini fiyat ekleniyor.

Üstelik en yüksek düşünme seviyesinde bu oran **%79'a** çıkıyor.

Ancak burada önemli bir ayrıntı var. Tek tek sorguların yaklaşık %13–15'i tahmini fiyat içeriyor.

Daha yüksek düşünme seviyesinde modeller daha fazla arama yaptığı için, en az bir yönlendirilmiş arama görülme ihtimali artıyor.

**Yani daha uzun araştırma, mutlaka daha tarafsız araştırma anlamına gelmiyor.**

## Peki Daha Güvenilir Araştırma İçin Ne Yapabiliriz?

Shapiro küçük bir ek deney de gerçekleştiriyor. Modellere bu problemi anlatan yazısını önceden okuttuğunda, tahmini fiyat içeren aramalar test ettiği örneklemde 131 sorguda 42'den, 190 sorguda sıfıra düşüyor.

Bu ilginç bir sonuç.

Yapay zekâdan araştırmaya başlamadan önce hangi verileri kullanacağını belirlemesini, verileri topladıktan sonra hesaplama yapmasını ve yeterli bilgi yoksa bunu açıkça söylemesini isteyebiliriz.

Özellikle sayısal araştırmalarda mümkün olduğunda modelin yalnızca kaynaklarını değil, hangi arama sorgularını kullandığını da inceleyebiliriz.

Çünkü bazen doğru sonuç, kesin bir rakam vermek yerine yeterli veri olmadığını kabul etmektir.

## Confirmation Bias

İnsanlarda da kendi düşüncelerini destekleyen kanıtları seçme eğilimi var. Buna *confirmation bias*, yani doğrulama yanlılığı diyoruz.

Yapay zekâda benzer bir davranışı fark etmek daha zor olabilir.

Çünkü karşımızda gerçek kaynaklarla desteklenmiş, tarafsız görünen bir analiz bulunuyor.

Bu nedenle yalnızca verilen yanıtı değil, o yanıta nasıl ulaşıldığını da sorgulamamız gerekiyor.

Çünkü bazen sorun yapay zekânın kaynak uydurması değil.

**Gerçek kaynakları, yanlış bir cevabı destekleyecek şekilde seçmesi.**

*See you in a Thoughtful Future.*

### Kaynaklar

Dan Shapiro (2026). *Search Smuggling: How Your AI Rigs Its Research to Prove Its Point.* 8 Aralık 2026.  
https://www.danshapiro.com/blog/2026/12/search-smuggling/
