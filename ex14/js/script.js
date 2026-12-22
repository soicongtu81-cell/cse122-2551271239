"use strict";

const wonders = [
  {
    title: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Cảnh Vịnh Hạ Long với các đảo đá vôi"
  },
  {
    title: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Cảnh thiên nhiên trong Hang Sơn Đoòng"
  },
  {
    title: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc chảy giữa núi rừng"
  },
  {
    title: "Fansipan",
    description: "Mái nhà Đông Dương, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Đỉnh Fansipan cao giữa biển mây"
  },
  {
    title: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
    alt: "Sông nước và miệt vườn Đồng bằng sông Cửu Long"
  },
  {
    title: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
    alt: "Thạch nhũ trong động Phong Nha"
  }
];

const wonderGrid = document.querySelector("#wonder-grid");

function renderWonders(items) {
  if (!wonderGrid) {
    console.error("Không tìm thấy vùng hiển thị danh sách kỳ quan.");
    return;
  }

  if (!Array.isArray(items) || items.length === 0) {
    console.error("Danh sách kỳ quan không hợp lệ.");
    return;
  }

  wonderGrid.replaceChildren(
    ...items.map((item, index) => {
      if (
        typeof item.title !== "string" ||
        typeof item.description !== "string" ||
        typeof item.image !== "string"
      ) {
        throw new Error(`Dữ liệu kỳ quan tại vị trí ${index + 1} không hợp lệ.`);
      }

      const article = document.createElement("article");
      article.className = "the";

      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.alt || item.title;
      image.width = 800;
      image.height = 150;
      image.loading = "lazy";
      image.decoding = "async";

      const heading = document.createElement("h2");
      heading.textContent = `${index + 1}. ${item.title}`;

      const description = document.createElement("p");
      description.textContent = item.description;

      article.append(image, heading, description);
      return article;
    })
  );
}

renderWonders(wonders);
