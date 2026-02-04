import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import {Link} from "react-router"


export default function SignUp() {
  return (
    <div>
      <Helmet>
        <title>Signup</title>
      </Helmet>
      <Header/>
      <main>
        <form>
          <p>Create nem account</p>
          <input required placeholder="enter email" type="email" />
          <input required placeholder="enter password" type="password" />
        <button>Sign up</button>
        <p className="account"><Link to="/SignIn">Aleardy have an account?SingIn</Link></p>
        </form>
      </main>
      <Footer/>
    </div>
  );
}


