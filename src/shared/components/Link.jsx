const Link = ({ children, href, className = "text-primary hover:underline font-medium", ...props }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
            {...props}
        >
            {children}
        </a>
    )
}

export default Link
