import { useState } from "react";

function Home() {
  const [active, setActive] = useState("task");

  const screenshots = [
    // 1
    "/screenshots/Products-jadvalini-yaratish.png",

    // 2
    "/screenshots/Products-jadvaliga-ma'lumot-qo'shish.png",

    // 3
    "/screenshots/Barcha-mahsulotlarni-chiqarish.png",

    // 4
    "/screenshots/Kerakli-ustunlarni-chiqarish.png",

    // 5
    "/screenshots/Narxi-1000-dan-katta-mahsulotlarni-chiqarish.png",

    // 6
    "/screenshots/Apple-brendidagi-mahsulotlarni-chiqarish.png",

    // 7
    "/screenshots/Laptop-kategoriyasidagi-mahsulotlarni-chiqarish.png",

    // 8
    "/screenshots/Mahsulot-ma'lumotlarini-yangilash.png",

    // 9
    "/screenshots/Barcha-mahsulotlarni-chiqarish2.png",

    // 10
    "/screenshots/Mahsulotni-o'chirish.png",

    // 11
    "/screenshots/Barcha-mahsulotlarni-chiqarish3.png",

    // 12
    "/screenshots/Jadval-ustunlarini-qo'shish.png",

    // 13
    "/screenshots/Barcha-mahsulotlarni-chiqarish4.png",

    // 14
    "/screenshots/Jadval-ustunlarini-o'chirish.png",

    // 15
    "/screenshots/Barcha-mahsulotlarni-chiqarish5.png",
  ];

  return (
    <div className="container">
      <h1>Online Shop Database Homework</h1>

      <div className="buttons">
        <button
          className={active === "task" ? "active" : ""}
          onClick={() => setActive("task")}
        >
          Vazifa sharti
        </button>

        <button
          className={active === "screenshots" ? "active" : ""}
          onClick={() => setActive("screenshots")}
        >
          Screenshots
        </button>
      </div>

      {/* Vazifa sharti */}
      {active === "task" && (
        <div>
          <h2>PostgreSQL Uyga Vazifa - Online Shop Database</h2>

          <table>
            <thead>
              <tr>
                <th>Ustun</th>
                <th>Ma'lumot turi</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>id</td>
                <td>SERIAL PRIMARY KEY</td>
              </tr>

              <tr>
                <td>name</td>
                <td>VARCHAR(100)</td>
              </tr>

              <tr>
                <td>brand</td>
                <td>VARCHAR(50)</td>
              </tr>

              <tr>
                <td>price</td>
                <td>INT</td>
              </tr>

              <tr>
                <td>quantity</td>
                <td>INT</td>
              </tr>

              <tr>
                <td>category</td>
                <td>VARCHAR(50)</td>
              </tr>

              <tr>
                <td>rating</td>
                <td>INT</td>
              </tr>

              <tr>
                <td>in_stock</td>
                <td>BOOLEAN</td>
              </tr>
            </tbody>
          </table>

          <ol>
            <li>CREATE TABLE yordamida products jadvalini yarating.</li>

            <li>
              Kamida 7 ta mahsulot qo'shing (iPhone, Samsung, MacBook va
              boshqalar).
            </li>

            <li>SELECT * yordamida barcha mahsulotlarni chiqaring.</li>

            <li>Faqat name, brand va price ustunlarini chiqaring.</li>

            <li>WHERE yordamida turli filtrlashlarni bajaring.</li>

            <li>
              UPDATE yordamida narx, son va rating qiymatlarini o'zgartiring.
            </li>

            <li>DELETE yordamida bitta mahsulotni o'chiring.</li>

            <li>
              ALTER TABLE ADD COLUMN yordamida discount va color ustunlarini
              qo'shing.
            </li>

            <li>ALTER TABLE DROP COLUMN yordamida color ustunini o'chiring.</li>

            <li>SELECT * yordamida jadvalning oxirgi holatini chiqaring.</li>
          </ol>
        </div>
      )}
      {/* Screenshots qismi */}
      {active === "screenshots" && (
        <div>
          <h2>SQL Query Screenshots</h2>

          {screenshots.map((img, index) => (
            <div className="screenshot-item" key={index}>
              <h3>{index + 1}-rasm</h3>

              <img
                src={img}
                alt={`Screenshot ${index + 1}`}
                className="screenshot-img"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default Home;
