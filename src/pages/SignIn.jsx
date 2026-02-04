import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import {Link} from "react-router"

export default function SignIn() {
  return (
    <div>
      <Helmet>
        <title>Signin</title>
      </Helmet>
      <Header/>
      <main>
        <form>
          <p>
            welcome back
          </p>
          <input required placeholder="amalsafi472003@gmail.com" type="email" />
          <input required placeholder="*************" type="password" />
        <button>Sign in</button>
        <p className="account"><Link to="/Signup">You Dont have an account?SingUp</Link></p>
        </form>
      </main>
      <Footer/>
    </div>
  );
}


