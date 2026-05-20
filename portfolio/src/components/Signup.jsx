
import React, { useState } from "react";
import "./Signup.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

const validate = () => {
  let newErrors = {};

  const usernameRegex = /^[A-Za-z\s]+$/;

  if (!formData.username.trim()) {
    newErrors.username = "Username is required";
  } else if (!usernameRegex.test(formData.username)) {
    newErrors.username = "Username should contain only letters (no numbers)";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formData.email) {
    newErrors.email = "Email is required";
  } else if (!emailRegex.test(formData.email)) {
    newErrors.email = "Enter a valid email";
  }

  const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/;

  if (!formData.password) {
    newErrors.password = "Password is required";
  } else if (!passwordRegex.test(formData.password)) {
    newErrors.password =
      "Password must have 6+ chars, 1 number & 1 special character";
  }

  return newErrors;
};

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Form Submitted:", formData);
      alert("Signup Successful ✅");
    }
  };

  return (
    <section className="signup">
      <div className="signup-container">
        <h1>Create Account</h1>

        <form className="signup-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="username"
            placeholder="Full Name"
            value={formData.username}
            onChange={handleChange}
          />
          {errors.username && <p className="error">{errors.username}</p>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>
      </div>
    </section>
  );
};

export default Signup;

// // import React, { useState } from "react";
// // import "./Signup.css";

// // const Signup = () => {
// //   const [formData, setFormData] = useState({
// //     username: "",
// //     email: "",
// //     password: "",
// //   });

// //   const [errors, setErrors] = useState({});

// //   const handleChange = (event) => {
// //     const { name, value } = event.target;

// //     setFormData((prevState) => ({
// //       ...prevState,
// //       [name]: value,
// //     }));
// //   };

// //   const validate = () => {
// //     let newErrors = {};

// //     const usernameRegex = /^[A-Za-z]{3,}$/;

// //     if (!formData.username) {
// //       newErrors.username = "Username is required";
// //     } else if (!usernameRegex.test(formData.username)) {
// //       newErrors.username = "Only letters, min 3 characters";
// //     }

// //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// //     if (!formData.email) {
// //       newErrors.email = "Email is required";
// //     } else if (!emailRegex.test(formData.email)) {
// //       newErrors.email = "Enter a valid email";
// //     }

// //     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

// //     if (!formData.password) {
// //       newErrors.password = "Password is required";
// //     } else if (!passwordRegex.test(formData.password)) {
// //       newErrors.password = "Min 6 chars, include at least 1 letter & 1 number";
// //     }

// //     return newErrors;
// //   };

// //   const handleSubmit = (event) => {
// //     event.preventDefault();

// //     const validationErrors = validate();
// //     setErrors(validationErrors);

// //     if (Object.keys(validationErrors).length === 0) {
// //       alert("Signup Successful ✅");
// //       console.log(formData);
// //     }
// //   };

// //   return (
// //     <section className="signup">
// //       <div className="signup-container">
// //         <h1>Create Account</h1>

// //         <form onSubmit={handleSubmit}>

// //           <input
// //             type="text"
// //             name="username"
// //             placeholder="Full Name"
// //             value={formData.username}
// //             onChange={handleChange}
// //           />
// //           {errors.username && <p className="error">{errors.username}</p>}

// //           <input
// //             type="email"
// //             name="email"
// //             placeholder="Email"
// //             value={formData.email}
// //             onChange={handleChange}
// //           />
// //           {errors.email && <p className="error">{errors.email}</p>}

// //           <input
// //             type="password"
// //             name="password"
// //             placeholder="Password"
// //             value={formData.password}
// //             onChange={handleChange}
// //           />
// //           {errors.password && <p className="error">{errors.password}</p>}

// //           <button type="submit">Sign Up</button>
// //         </form>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Signup;

// // import React, { useState } from "react";
// // import "./Signup.css";

// // const Signup = () => {
// //   const [formData, setFormData] = useState({
// //     username: "",
// //     email: "",
// //     password: "",
// //   });

// //   const handleChange = (event) => {
// //     // console.log("event>>>>>", event)
// //     const { name, value } = event.target;
// //     setFormData((prevState) => ({
// //       ...prevState, // Keep existing values
// //       [name]: value, // Update only the specific field changed
// //     }));
// //   };

// //     const handleSubmit = (event) => {
// //       event.preventDefault();
// //       console.log("Form Submitted:", formData);
// //     };
// //      return (
// //     <form onSubmit={handleSubmit}>
// //       {/* 3. Assign 'name' attributes matching state keys */}
// //       <input
// //         name="username"
// //         value={formData.username}
// //         onChange={handleChange}
// //         placeholder="Username"
// //       />
// //       <input
// //         name="email"
// //         value={formData.email}
// //         onChange={handleChange}
// //         placeholder="Email"
// //       />
// //       <button type="submit">Submit</button>
// //     </form>
// //   );

// //   return (
// //     <section className="signup">
// //       <div className="signup-container">
// //         <h1>Create Account</h1>

// //         <form className="signup-form">
// //           <input type="text" placeholder="Full Name" required />
// //           <input type="email" placeholder="Email" required />
// //           <input type="password" placeholder="Password" required />

// //           <button className="signup-btn">Sign Up</button>
// //         </form>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Signup;
