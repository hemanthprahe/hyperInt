import React from 'react'
import techBg from "../../assets/imgs/jobb.jpg";
import aboutBg from "../../assets/imgs/job.jpg";
import ctctbg from "../../assets/imgs/ctct.jpg";

const reviewImages = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/54.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
];

const Jobs = () => {
  return (
      <section className="review-section container-fluid w-100  "
        //  style={{backgroundColor:"#cbacac"}}
         >
           <div className=" row d-flex flex-column align-items-start">
             {/* LEFT COLUMN */}
            
     
             {/* 2 */}
             <div className="col-12 col-md-4 col-lg-12  vh-75 "
               style={{
         backgroundImage: `url(${techBg})`,
         backgroundSize: "contain",
        //  backgroundPosition: "100% 100%",
         backgroundRepeat: "no-repeat",
         minHeight: "700px",
         position: "relative",
         // width: "100%",
         borderRadius: "12px"
       }}>
        <div
         style={{
           position: "absolute",
           inset: 0,
         //   background: "rgba(203, 198, 198, 0.2)",
           borderRadius: "12px"
         }}
       /> 
       <div className="d-flex flex-column align-items-start justify-content-start gap-0 p-4 " style={{position:"absolute",inset:0}}> 
         <h1 className="d-flex " style={{ fontSize: "6rem" }}>We help </h1>
         <h1 className="d-flex" style={{ fontSize: "6rem" }}>You</h1>
         <h1 className="d-flex" style={{ fontSize: "6rem" }}>Find </h1>
         <h1 className="d-flex" style={{ fontSize: "6rem" }}>Opportunities</h1>
       </div>
       
             {/* <img
                   src="/src/assets/imgs/rt.jpg"
                   alt="WhatsApp"
                               style={{ borderRadius: "8px", objectFit: "cover",width:"100%" }}
                 /> */}
             </div>
             {/*  */}

               <div className="container my-5 px-5">
                   <div className="row align-items-center">
             
                     {/* Left Content */}
                  

                     <div className="col-12 col-md-6 text-center">
                       <img
                         src={aboutBg}
                         alt="section visual"
                         className="img-fluid rounded"
                       />
                     </div>
             
                     {/* Right Image */}
                        <div className="col-12 col-md-6 mb-4 mb-md-0 text-center">
                       <h2 className="fw-bold mb-3">
                         Discover Amazing Experiences
                       </h2>
             
                       <p className="text-muted">
                         Explore a wide range of opportunities tailored just for you. 
                         Whether you're looking for jobs, courses, or inspiration — 
                         we’ve got everything in one place.
                       </p>
             
                       <button className="btn btn-dark mt-3  ">
                         Get Started
                       </button>
                     </div>
             
                   </div>
                 </div>

                 {/*  */}

                   <div className="container my-5 px-5">
                       <div className="row align-items-center">
                 
                         {/* Left Content */}
                         <div className="col-12 col-md-6 mb-4 mb-md-0">
                           <h2 className="fw-bold mb-3">
                             Start Your Journey with Us
                           </h2>
                 
                           <p className="text-muted">
                             Explore a wide range of opportunities tailored just for you. 
                             Whether you're looking for jobs, courses, or inspiration — 
                             we’ve got everything in one place.
                           </p>
                 
                           <button className="btn btn-dark mt-3 ">
                             Get Started
                           </button>
                         </div>
                 
                         {/* Right Image */}
                         <div className="col-12 col-md-6 text-center">
                           <img
                             src={ctctbg}
                             alt="section visual"
                             className="img-fluid rounded"
                           />
                         </div>
                 
                       </div>
                     </div>
     
             {/* MIDDLE COLUMN */}
             <div className="container px-5 pt-5">
             <div className="col-12 col-md-4 col-lg-12 d-flex gap-4  mb-4">
               <div className="customer-reviews-card ">
                 <div className="customer-reviews-title">Customer Reviews</div>
                 <div className="customer-reviews-sub">
                   Real stories from happy customers
                 </div>
     
                 <div className="customer-reviews-photos d-flex gap-2 mt-3 flex-wrap">
                   {reviewImages.map((img, idx) => (
                     <img
                       key={idx}
                       src={img}
                       alt="review"
                       className="review-photo"
                     />
                   ))}
                 </div>
     
                 <div className="customer-reviews-note mt-2">
                   Click any photo to read the full review
                 </div>
               </div>
               {/*  */}
               <div className="customer-reviews-card">
                 <div className="customer-reviews-title">Customer Reviews</div>
                 <div className="customer-reviews-sub">
                   Real stories from happy customers
                 </div>
     
                 <div className="customer-reviews-photos d-flex gap-2 mt-3 flex-wrap">
                   {reviewImages.map((img, idx) => (
                     <img
                       key={idx}
                       src={img}
                       alt="review"
                       className="review-photo"
                     />
                   ))}
                 </div>
     
                 <div className="customer-reviews-note mt-2">
                   Click any photo to read the full review
                 </div>
               </div>
               {/*  */}
               {/*  */}
               <div className="customer-reviews-card">
                 <div className="customer-reviews-title">Customer Reviews</div>
                 <div className="customer-reviews-sub">
                   Real stories from happy customers
                 </div>
     
                 <div className="customer-reviews-photos d-flex gap-2 mt-3 flex-wrap">
                   {reviewImages.map((img, idx) => (
                     <img
                       key={idx}
                       src={img}
                       alt="review"
                       className="review-photo"
                     />
                   ))}
                 </div>
     
                 <div className="customer-reviews-note mt-2">
                   Click any photo to read the full review
                 </div>
               </div>
               {/*  */}
             </div>
     
             {/* RIGHT COLUMN */}
             
     
             
     
             <div className="col-12 col-md-4 col-lg-12 mb-4 ">
               <div className="review-card  ">
                 <h2>A trip down memory lane</h2>
     
                 <p className="review-text">
                   yaar jab bhi main is peanut butter ko khata hoon na mujhe bachpan
                   ki yaad aati hai... woh din jab spoon se khana badi maza aata tha.
                   it's unsweetened so flavor totally authentic hai. thoda crunchy
                   thoda creamy perfect balance. our health ke liye bhi acha hai
                   gluten-free hai toh guilt bhi nahi. kaafi natural ingredients hain
                   bina kisi preservatives ke... bas roasted peanuts. i just scoop it
                   out no bread needed. best part? koi cholesterol nahi. seriously 5
                   stars for this one.
                 </p>
     
                 <div className="review-rating">
                   {"★".repeat(5)} <span>(5/5)</span>
                 </div>
     
                 <div className="review-author">
                   <strong>Chetana Modi</strong>
                   <div>25 Jan 2023 · Ahmedabad</div>
                 </div>
               </div>
             </div>
             {/*  */}
             <div className="col-12 col-md-4 col-lg-12 mb-4 ">
               <div className="review-card  ">
                 <h2>A trip down memory lane</h2>
     
                 <p className="review-text">
                   yaar jab bhi main is peanut butter ko khata hoon na mujhe bachpan
                   ki yaad aati hai... woh din jab spoon se khana badi maza aata tha.
                   it's unsweetened so flavor totally authentic hai. thoda crunchy
                   thoda creamy perfect balance. our health ke liye bhi acha hai
                   gluten-free hai toh guilt bhi nahi. kaafi natural ingredients hain
                   bina kisi preservatives ke... bas roasted peanuts. i just scoop it
                   out no bread needed. best part? koi cholesterol nahi. seriously 5
                   stars for this one.
                 </p>
     
                 <div className="review-rating">
                   {"★".repeat(5)} <span>(5/5)</span>
                 </div>
     
                 <div className="review-author">
                   <strong>Chetana Modi</strong>
                   <div>25 Jan 2023 · Ahmedabad</div>
                 </div>
               </div>
             </div>
             {/*  */}
             {/* 3 */}
             <div className="col-12 col-md-4 col-lg-12 mb-4 ">
               <div className="review-card  ">
                 <h2>A trip down memory lane</h2>
     
                 <p className="review-text">
                   yaar jab bhi main is peanut butter ko khata hoon na mujhe bachpan
                   ki yaad aati hai... woh din jab spoon se khana badi maza aata tha.
                   it's unsweetened so flavor totally authentic hai. thoda crunchy
                   thoda creamy perfect balance. our health ke liye bhi acha hai
                   gluten-free hai toh guilt bhi nahi. kaafi natural ingredients hain
                   bina kisi preservatives ke... bas roasted peanuts. i just scoop it
                   out no bread needed. best part? koi cholesterol nahi. seriously 5
                   stars for this one.
                 </p>
     
                 <div className="review-rating">
                   {"★".repeat(5)} <span>(5/5)</span>
                 </div>
     
                 <div className="review-author">
                   <strong>Chetana Modi</strong>
                   <div>25 Jan 2023 · Ahmedabad</div>
                 </div>
               </div>
             </div>
             {/* 3 */}
             </div>
           </div>
           {/* footer */}
           {/* <Footer/> */}
         </section>
   )
}

export default Jobs