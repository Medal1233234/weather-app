function About() {
    return (
        <div className="page about-page">

            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-weather-icon">🌤️</div>

                <p className="about-label">ABOUT WEATHERNOW</p>

                <h1>
                    Weather information,
                    <span> made simple.</span>
                </h1>

                <p className="about-intro">
                    WeatherNow is a simple and responsive weather application
                    designed to help you quickly understand current weather
                    conditions and temperature changes in cities around the world.
                </p>
            </section>


            {/* Introduction Card */}
            <section className="about-card about-introduction">

                <div className="section-icon">🌍</div>

                <div>
                    <h2>What is WeatherNow?</h2>

                    <p>
                        WeatherNow is a client-side weather application that
                        retrieves real-time weather information from a weather
                        API. Users can search for cities and view important
                        information such as temperature, humidity, weather
                        conditions, wind speed, and atmospheric pressure.
                    </p>

                    <p>
                        The application also provides a 24-hour temperature
                        forecast through a visual chart, making it easier to
                        understand how the temperature may change throughout
                        the day.
                    </p>
                </div>

            </section>


            {/* Features */}
            <section className="about-section">

                <div className="section-heading">
                    <p className="about-label">WHAT YOU CAN DO</p>
                    <h2>Features of WeatherNow</h2>
                    <p>
                        Everything you need for a quick look at the weather.
                    </p>
                </div>


                <div className="features">

                    <div className="feature-card">
                        <span className="feature-icon">🌡️</span>

                        <h3>Current Temperature</h3>

                        <p>
                            Check the current temperature and understand the
                            weather conditions in your selected city.
                        </p>
                    </div>


                    <div className="feature-card">
                        <span className="feature-icon">💧</span>

                        <h3>Humidity</h3>

                        <p>
                            View the current humidity level to get a better
                            understanding of the atmosphere.
                        </p>
                    </div>


                    <div className="feature-card">
                        <span className="feature-icon">💨</span>

                        <h3>Wind Information</h3>

                        <p>
                            Check wind speed and other useful atmospheric
                            information for the selected location.
                        </p>
                    </div>


                    <div className="feature-card">
                        <span className="feature-icon">📊</span>

                        <h3>24-Hour Forecast</h3>

                        <p>
                            View temperature changes throughout the next
                            24 hours using an easy-to-read chart.
                        </p>
                    </div>


                    <div className="feature-card">
                        <span className="feature-icon">🌡️</span>

                        <h3>Temperature Units</h3>

                        <p>
                            Switch between Celsius and Fahrenheit depending
                            on your preferred unit of measurement.
                        </p>
                    </div>


                    <div className="feature-card">
                        <span className="feature-icon">🌙</span>

                        <h3>Dark Mode</h3>

                        <p>
                            Switch between light and dark themes for a more
                            comfortable viewing experience.
                        </p>
                    </div>

                </div>

            </section>


            {/* How It Works */}
            <section className="about-card how-it-works">

                <div className="section-heading">
                    <p className="about-label">HOW IT WORKS</p>

                    <h2>From search to forecast</h2>

                    <p>
                        WeatherNow uses a simple process to provide weather
                        information.
                    </p>
                </div>


                <div className="steps">

                    <div className="step">
                        <div className="step-number">1</div>

                        <div>
                            <h3>Search for a city</h3>

                            <p>
                                Enter the name of a city to find its current
                                weather information.
                            </p>
                        </div>
                    </div>


                    <div className="step">
                        <div className="step-number">2</div>

                        <div>
                            <h3>Fetch weather data</h3>

                            <p>
                                The application sends a request to the weather
                                API and receives the latest available data.
                            </p>
                        </div>
                    </div>


                    <div className="step">
                        <div className="step-number">3</div>

                        <div>
                            <h3>View the results</h3>

                            <p>
                                WeatherNow displays the current conditions,
                                weather details, and forecast information.
                            </p>
                        </div>
                    </div>

                </div>

            </section>


            {/* Technology Section */}
            <section className="about-section">

                <div className="section-heading">
                    <p className="about-label">BUILT WITH</p>

                    <h2>Technologies behind the app</h2>
                </div>


                <div className="technology-grid">

                    <div className="technology-card">
                        <span>⚛️</span>
                        <strong>React</strong>
                        <small>Component-based UI</small>
                    </div>

                    <div className="technology-card">
                        <span>🎨</span>
                        <strong>CSS</strong>
                        <small>Responsive styling</small>
                    </div>

                    <div className="technology-card">
                        <span>🔗</span>
                        <strong>REST API</strong>
                        <small>Weather data</small>
                    </div>

                    <div className="technology-card">
                        <span>💾</span>
                        <strong>Local Storage</strong>
                        <small>Preference persistence</small>
                    </div>

                </div>

            </section>


            {/* Project Note */}
            <section className="about-note">

                <div className="note-icon">☁️</div>

                <div>
                    <h2>Why WeatherNow?</h2>

                    <p>
                        WeatherNow was created as a practical React project to
                        demonstrate client-side routing, API integration,
                        asynchronous data fetching, reusable components,
                        responsive design, charts, and browser local storage.
                    </p>
                </div>

            </section>

        </div>
    );
}

export default About;