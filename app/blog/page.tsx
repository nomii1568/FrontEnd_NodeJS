import React from "react";
import Link from "next/link";

export default function content2Page(){
    return(
        <div>
            <h1>Welcome to the blog page!</h1>
            <p>This is where you can find all the latest blog posts.</p>
            <p>Use the navigation bar to explore other sections of the site</p>
            <p>Check out the <a href="/">Home</a> page for more information.</p>
        </div>
    );
};