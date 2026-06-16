import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuth } from "../../redux/slices/auth";

export const Footer = () => {
  const isAuth = useSelector(selectIsAuth);

  return (
    <footer className="footer">
      <div className="inner">

        <div>
          <div className="logo">MVP<span>CARS</span></div>
          <p className="desc">
            Найбільший майданчик для купівлі та продажу автомобілів в Україні.
            Тисячі перевірених оголошень щодня.
          </p>
        </div>

        <div>
          <div className="colTitle">Каталог</div>
          <Link className="link" to="/cars">Всі оголошення</Link>
          <Link className="link" to="/cars?condition=Нове">Нові авто</Link>
          <Link className="link" to="/cars?condition=Вживане">Вживані авто</Link>
          <Link className="link" to="/cars?condition=Під пригон">Під пригон</Link>
        </div>

        <div>
          <div className="colTitle">Марки</div>
          {["BMW","Mercedes","Audi","Toyota","Volkswagen","Tesla"].map(b => (
            <Link key={b} className="link" to={`/cars?brand=${b}`}>{b}</Link>
          ))}
        </div>

        <div>
          <div className="colTitle">Для продавців</div>
          <Link className="link" to="/add-post">Подати оголошення</Link>
          <Link className="link" to="/profile">Мій кабінет</Link>
          {!isAuth && (
            <>
              <Link className="link" to="/register">Реєстрація</Link>
              <Link className="link" to="/login">Вхід</Link>
            </>
          )}
        </div>

      </div>
      <div className="bottom">
        <span>© {new Date().getFullYear()} MVP CARS. Всі права захищені.</span>
      </div>
    </footer>
  );
};