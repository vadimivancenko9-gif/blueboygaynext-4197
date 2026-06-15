import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";

export const seed = new Hono()
  .post("/", async (c) => {
    // Seed products
    const productData = [
      {
        name: "Плащ «Рама»",
        description: "Класичний oversize-плащ з японського вовняного габардину. Мінімалістична конструкція підкреслює силует, залишаючи простір для вираження.",
        price: 12800,
        category: "outerwear",
        sizes: JSON.stringify(["XS", "S", "M", "L", "XL"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
        fabric: "100% вовна",
        fabricOrigin: "Японія, Osaka Textile",
        inStock: true,
        featured: true,
        capsuleWeek: false,
      },
      {
        name: "Футболка «Полотно»",
        description: "Базова футболка з єгипетської бавовни 280 г/м². Щільна, але дихаюча. Основа будь-якої капсули.",
        price: 2400,
        category: "daily",
        sizes: JSON.stringify(["XS", "S", "M", "L", "XL", "XXL"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80",
        fabric: "100% єгипетська бавовна",
        fabricOrigin: "Єгипет → Україна",
        inStock: true,
        featured: true,
        capsuleWeek: true,
      },
      {
        name: "Светр «Основа»",
        description: "Грубої в'язки светр з мериносової вовни. Природне тепло без компромісів. Носиться на голе тіло або поверх сорочки.",
        price: 5600,
        category: "knitwear",
        sizes: JSON.stringify(["S", "M", "L", "XL"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80", "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1555443805-658637491dd4?w=400&q=80",
        fabric: "100% мериносова вовна",
        fabricOrigin: "Австралія → Польща",
        inStock: true,
        featured: false,
        capsuleWeek: true,
      },
      {
        name: "Штани «Контур»",
        description: "Широкі прямі штани з льону та бавовни. Вільний силует, глибокі кишені, ідеальна довжина.",
        price: 4800,
        category: "daily",
        sizes: JSON.stringify(["XS", "S", "M", "L", "XL"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80", "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
        fabric: "55% льон, 45% бавовна",
        fabricOrigin: "Франція, Safilin",
        inStock: true,
        featured: true,
        capsuleWeek: true,
      },
      {
        name: "Пальто «Архітектура»",
        description: "Структурне пальто з вовняного драпу. Кутові плечі, закрита застібка, розріз ззаду. Архітектура для тіла.",
        price: 18500,
        category: "outerwear",
        sizes: JSON.stringify(["XS", "S", "M", "L"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80", "https://images.unsplash.com/photo-1520975867082-8c3fc08929c1?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
        fabric: "80% вовна, 20% кашемір",
        fabricOrigin: "Італія, Loro Piana",
        inStock: true,
        featured: true,
        capsuleWeek: false,
      },
      {
        name: "Шарф «Тиша»",
        description: "Великий шарф-плед із кашемірово-вовняного блендy. 220 × 80 см. Стає частиною образу, а не лише аксесуаром.",
        price: 3200,
        category: "accessories",
        sizes: JSON.stringify(["ONE SIZE"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80", "https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1555443805-658637491dd4?w=400&q=80",
        fabric: "70% кашемір, 30% вовна",
        fabricOrigin: "Монголія → Україна",
        inStock: true,
        featured: false,
        capsuleWeek: false,
      },
      {
        name: "Водолазка «Нитка»",
        description: "Тонка водолазка щільного в'язання. Мікрофібра, що тримає форму. Базовий шар для будь-якої пори.",
        price: 3600,
        category: "knitwear",
        sizes: JSON.stringify(["XS", "S", "M", "L", "XL"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1520975867082-8c3fc08929c1?w=800&q=80", "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1555443805-658637491dd4?w=400&q=80",
        fabric: "95% мериносова вовна, 5% нейлон",
        fabricOrigin: "Австрія, Schoeller",
        inStock: true,
        featured: false,
        capsuleWeek: false,
      },
      {
        name: "Сумка «Форма»",
        description: "Структурна шкіряна сумка-тоут. Рослинне дублення, мінімальна фурнітура. Вміщує все необхідне без зайвого.",
        price: 8900,
        category: "accessories",
        sizes: JSON.stringify(["ONE SIZE"]),
        images: JSON.stringify(["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80", "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80"]),
        textureImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
        fabric: "100% шкіра рослинного дублення",
        fabricOrigin: "Італія, Conceria Walpier",
        inStock: true,
        featured: true,
        capsuleWeek: false,
      },
    ];

    await db.delete(schema.products);
    for (const p of productData) {
      await db.insert(schema.products).values(p);
    }

    // Seed blog posts
    await db.delete(schema.blogPosts);
    await db.insert(schema.blogPosts).values([
      {
        title: "Чому «ніщо» — це теж дизайн",
        slug: "why-nothing-is-design",
        excerpt: "Про концепцію whitespace у моді та архітектурі. Як пауза формує звучання.",
        content: "Порожнеча — це не відсутність. Це простір для дихання. Японці називають це «ма» — пауза між нотами, яка надає музиці сенс...",
        coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
        category: "маніфест",
      },
      {
        title: "Тканина як мова",
        slug: "fabric-as-language",
        excerpt: "Як ми вибираємо матеріали та чому їх походження важливе.",
        content: "Кожна тканина має свою мову. Льон говорить про землю та вітер. Кашемір — про ніжність та захист. Вовна — про стійкість...",
        coverImage: "https://images.unsplash.com/photo-1555443805-658637491dd4?w=1200&q=80",
        category: "виробництво",
      },
      {
        title: "Капсула: від ідеї до образу",
        slug: "capsule-from-idea-to-look",
        excerpt: "Гід по створенню повноцінного гардеробу з 10 речей.",
        content: "Капсульний гардероб — це не обмеження. Це свобода. Коли кожна річ поєднується з іншою, ранкові рішення стають легкими...",
        coverImage: "https://images.unsplash.com/photo-1558618047-3c8d75e0d9d7?w=1200&q=80",
        category: "стиль",
      },
    ]);

    return c.json({ message: "Seeded successfully" }, 200);
  });
