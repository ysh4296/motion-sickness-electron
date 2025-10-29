# Motion Sickness Electron

This project is an Electron application designed to help mitigate 3D motion sickness through various calibration and comfort control features. It provides a user-friendly interface for adjusting settings and visualizing the effects of motion adjustments in a virtual reality environment.

## Features

- **Calibration**: Adjust the 3D motion settings to suit individual preferences and reduce discomfort.
- **Comfort Controls**: Fine-tune comfort settings related to motion sickness, allowing users to customize their experience.
- **VR View**: Experience a virtual reality view that integrates motion adjustments for a smoother experience.

## Project Structure

```
motion-sickness-electron
├── src
│   ├── main
│   │   ├── main.ts          # Main entry point for the Electron application
│   │   └── preload.ts       # Preload script for secure context
│   ├── renderer
│   │   ├── index.html       # Main HTML file for the renderer process
│   │   ├── renderer.ts      # Main script for the renderer process
│   │   ├── styles
│   │   │   └── main.css     # CSS styles for the application
│   │   └── components
│   │       ├── Layout.tsx   # Main layout component
│   │       ├── Calibration.tsx # Component for calibration settings
│   │       ├── ComfortControls.tsx # Component for comfort controls
│   │       └── VRView.tsx   # Component for rendering the VR view
│   ├── utils
│   │   └── motionHelpers.ts  # Utility functions for motion calculations
│   └── shaders
│       └── motion_adjust.glsl # GLSL shader code for motion adjustments
├── public
│   └── favicon.ico          # Favicon for the application
├── package.json             # npm configuration file
├── tsconfig.json            # TypeScript configuration file
├── webpack.config.js        # Webpack configuration file
└── README.md                # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd motion-sickness-electron
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the application, run:
```
npm start
```

This will launch the Electron application, allowing you to explore the features designed to help with 3D motion sickness.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.