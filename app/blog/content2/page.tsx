import React from "react";
import Link from "next/link";

export default function content1Page(){
    return(
        <div>
            <h1>Content 2 Page</h1>
            <p>This is the content of the second page in the blog section </p>
            <p>Use the navigation bar to explore other sections of the site</p>
            <p>Check out the <a href="/blog">Blog Home</a> for more posts.</p>
        </div>
    );
};