function NavigationBar() {
    return (
        <div className="navigationBarWrapper" style={{
            borderBottom: "1px solid black"
        }}>
            <div className="logo" style={{ display: "flex", alignItems: "center", padding: "1rem" }}>
                <img src="src\assets\images\alpha-logo.png" alt="alpha-logo" width={"50px"} />
                <div style={{
                    fontSize: "2rem",
                    fontFamily: '"Fontdiner Swanky", serif',
                    marginLeft:"0.8rem"
                }}>Alpha</div>
            </div>
        </div>
    )
}

export default NavigationBar;