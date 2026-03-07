## Reflection

This project required building a responsive React application that integrates with the REST Countries API to display information about countries around the world. My development process started by reviewing the design requirements and planning the component structure of the application. Since the original project had previously been completed using HTML, CSS, and JavaScript, my focus was on refactoring the functionality into reusable React components while maintaining a similar user interface.

I began by setting up the project using Vite and organizing the file structure into separate folders for components, pages, and styles. The homepage was responsible for fetching the list of countries using the REST Countries API and storing the results in state using React’s `useState` hook. I used the `useEffect` hook to handle the data fetching side effect when the page first loads. The country data was then passed to smaller components such as `CountryGrid` and `CountryCard` to render the UI.

One challenge I faced was converting the original DOM manipulation code into React’s declarative approach. Instead of dynamically creating elements, I needed to use JSX and map over the data to generate components. Another challenge was managing navigation between pages. I solved this by using React Router to create routes for the homepage and the country detail page, allowing users to click on a country card and view additional information.

If I were to continue improving this project, I would enhance accessibility, add better loading and error states, and improve the styling to more closely match the design specifications. I would also consider using Bootstrap or Tailwind to help streamline the styling process.

## Live Demo

[View Live Site](https://react-project-development-pi.vercel.app/)

