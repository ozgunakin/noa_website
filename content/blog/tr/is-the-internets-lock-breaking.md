---
title: "İnternetin Kilidi Kırılıyor mu?"
date: "2026-12-11"
author: "NOA"
category: "AI safety"
description: "Yapay zekâ, dijital dünyada yıllardır güvendiğimiz şifreleme yöntemlerinin geleceğini yeniden gündeme taşıyor."
slug: "is-the-internets-lock-breaking"
lang: "tr"
cover_image: "/images/journal/internet-lock-cover.png"
---

# İnternetin Kilidi Kırılıyor mu?

Son günlerde teknoloji dünyası RSA-2048 hakkındaki çarpıcı bir iddiayla çalkalanıyor: Yapay zekânın, dünyanın en güçlü şifreleme sistemlerinden birini kırdığı konuşuluyor.

Henüz bu iddiayı doğrulayan bir kanıt yok. Ancak tartışmanın bu kadar dikkat çekmesinin önemli bir nedeni var.

RSA, uzun yıllardır dijital güvenliğin temel teknolojilerinden biri. Bankacılık sistemlerinden dijital imzalara kadar pek çok alanda kullanılıyor. Dolayısıyla RSA-2048'in kırılması, yalnızca matematiksel bir başarı değil, dijital güvenlik açısından da önemli bir dönüm noktası olurdu.

Bu tartışma, daha büyük bir meseleyi yeniden gündeme taşıyor: **Bugün güvenli kabul ettiğimiz sistemlerin geleceği.**

## RSA'nın Güvenliği Neye Dayanıyor?

RSA, biri herkese açık, diğeri yalnızca sahibinde bulunan iki anahtar kullanıyor. Açık anahtarla şifrelenen bir mesajı yalnızca ilgili özel anahtarla çözebiliyorsunuz.

Bu güvenliğin arkasında ise oldukça basit bir matematiksel fikir var.

İki asal sayı seçelim: 5 ve 11.

**5 × 11 = 55**

Çarpmak kolay. Elimizde yalnızca 55 olduğunda da biraz denemeyle asal çarpanları bulabiliyoruz.

Ancak RSA-2048'de yaklaşık **617 basamaklı** bir sayı kullanılıyor. Bu sayıyı oluşturan iki büyük asal çarpanı bulmak, günümüzün bilinen klasik yöntemleriyle pratik olarak mümkün değil.

![RSA'nın özü: iki asal sayıyı çarpmak kolay, çok büyük bir sayının asal çarpanlarını bulmak ise son derece zor.](/images/journal/rsa-in-a-nutshell.png)

RSA'nın matematiği daha kapsamlı olsa da güvenliğinin temelindeki zorluk bu.

**RSA, bir problemin çözülemez olmasına değil, mevcut yöntemlerle çözülmesinin olağanüstü zor olmasına dayanıyor.**

Hesaplama gücü ve matematiksel yöntemler geliştikçe bu zorluğun sınırları da değişebilir. Son günlerde yaşanan tartışmanın önemi burada ortaya çıkıyor.

## Yapay Zekâ Matematiğin Sınırlarını Değiştiriyor

RSA-2048'in yapay zekâ tarafından kırıldığına ilişkin söylentiler yayıldı. Ancak iddiayı doğrulayan bir kanıt ortaya çıkmadı.

Aynı dönemde Anthropic ve OpenAI, yapay zekâ modelleriyle yürüttükleri kriptografi araştırmalarında yeni matematiksel zayıflıklar keşfettiklerini açıkladı. Bu çalışmalar RSA-2048'in kırıldığı anlamına gelmiyordu.

Yine de önemli bir gelişmeye işaret ediyordu.

Yapay zekâ artık yalnızca mevcut matematiksel yöntemleri uygulamıyor. Yeni yaklaşımlar keşfetmeye ve güvenli kabul ettiğimiz sistemlerin sınırlarını araştırmaya da katkıda bulunuyor.

Üstelik bu değişimin tek kaynağı yapay zekâ değil.

Yeterince güçlü kuantum bilgisayarlar da RSA'nın dayandığı matematiksel problemi çözme potansiyeline sahip. Bugün RSA-2048'i bu şekilde kırabilecek bir kuantum bilgisayar bulunmuyor.

Ancak gelecekte bu hesaplama kapasitesine ulaşılması, mevcut güvenlik sistemleri açısından önemli bir risk oluşturuyor.

Çünkü şifrelemede güvenlik yalnızca bugünü ilgilendirmiyor.

## Bugün Güvenli Olan Veriler Yarın Açılabilir

Bugün şifrelenmiş bir mesajın ele geçirildiğini düşünelim.

Saldırgan mesajı okuyamıyor. Ancak onu silmek yerine saklıyor.

Yıllar sonra yeni bir teknoloji ortaya çıktığında, bugün çözemediği mesajı okuyabilir hâle gelebilir.

Bu yaklaşımın adı *Harvest Now, Decrypt Later.*

Yani bugün topla, gelecekte çöz.

Özellikle uzun yıllar gizli kalması gereken sağlık kayıtları, ticari sırlar ve devlet yazışmaları açısından ciddi bir risk.

Bugün yeterince güçlü olan bir şifreleme yöntemi, on yıl sonra aynı güvenliği sağlayamayabilir. Dolayısıyla önemli olan yalnızca verileri bugün korumak değil, gelecekte de gizli kalmalarını sağlamak.

Bu nedenle güvenlik dünyası mevcut yöntemlerin kırılmasını beklemeden yeni sistemlere geçmeye hazırlanıyor.

## Yeni Kilitler Hazırlanıyor

ABD Ulusal Standartlar ve Teknoloji Enstitüsü NIST, Ağustos 2024'te kuantum sonrası kriptografi için ilk üç standardını yayımladı.

Amaç, gelecekte yeterince güçlü kuantum bilgisayarlar ortaya çıktığında da güvenli kalabilecek yöntemlere geçmek.

Ancak yeni bir şifreleme algoritması geliştirmek, internetin güvenlik altyapısını değiştirmekten çok daha kolay.

Bankaların, bulut servislerinin, kamu kurumlarının ve milyonlarca yazılımın bu dönüşüme hazırlanması gerekiyor. Böyle bir geçiş yıllar sürebilir.

Üstelik bugün geliştirdiğimiz yeni yöntemlerin de gelecekte yeniden değerlendirilmesi gerekebilir.

Bu yüzden yalnızca güçlü şifreleme yöntemlerine değil, gerektiğinde onları değiştirebilecek sistemlere ihtiyacımız var.

## Güvenlik, Değişime Hazır Olmakla İlgili

RSA-2048'in kırıldığına dair doğrulanmış bir kanıt bulunmuyor. Ancak yaşanan tartışma, dijital güvenlikle ilgili önemli bir gerçeği hatırlatıyor.

Bir teknolojinin bugün güvenli olması, sonsuza kadar güvenli kalacağı anlamına gelmiyor.

Yapay zekâ yeni matematiksel yöntemlerin keşfini hızlandırırken, kuantum bilgisayarlar da hesaplamanın sınırlarını değiştirme potansiyeli taşıyor.

Bu gelişmeler karşısında güvenliği yalnızca mevcut algoritmaların gücüyle değerlendirmek yeterli değil. Kullanılan yöntemleri zamanında değiştirebilmek de güvenliğin bir parçası.

Çünkü gelecekte internetin güvenliğini belirleyecek asıl mesele, bugün kullandığımız kilitlerin ne kadar güçlü olduğu olmayabilir.

**O kilitler bir gün açılabildiğinde, bizim onları çoktan değiştirmiş olup olmayacağımız.**

*See you in a Thoughtful Future.*

### Kaynaklar

1. [Reuters (2026) — AI Encryption Scare Ebbs, but New Security Fears Emerge](https://www.reuters.com/legal/government/ai-encryption-scare-ebbs-new-security-fears-emerge-2026-11-30/)
2. [Anthropic & OpenAI (2026) — Joint Statement on Recent Advances in Cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
3. [NIST (2024) — First Three Finalized Post-Quantum Encryption Standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
4. [NIST — What Is Post-Quantum Cryptography?](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)
