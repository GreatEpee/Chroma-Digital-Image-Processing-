export const FILTERS = {
  NONE: {
    name: 'Original',
    matrix: [
      1, 0, 0, 0, 0,
      0, 1, 0, 0, 0,
      0, 0, 1, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  VINTAGE: {
    name: 'Vintage',
    matrix: [
      0.9, 0.5, 0.1, 0, 0,
      0.3, 0.8, 0.1, 0, 0,
      0.2, 0.3, 0.5, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  BLACK_WHITE: {
    name: 'B&W',
    matrix: [
      0.299, 0.587, 0.114, 0, 0,
      0.299, 0.587, 0.114, 0, 0,
      0.299, 0.587, 0.114, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  SEPIA: {
    name: 'Sepia',
    matrix: [
      0.393, 0.769, 0.189, 0, 0,
      0.349, 0.686, 0.168, 0, 0,
      0.272, 0.534, 0.131, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  SHARPEN: {
    name: 'Sharpen',
    matrix: [
      0, -1, 0, 0, 0,
      -1, 5, -1, 0, 0,
      0, -1, 0, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  CONTRAST: {
    name: 'Contrast',
    matrix: [
      1.5, 0, 0, 0, -25,
      0, 1.5, 0, 0, -25,
      0, 0, 1.5, 0, -25,
      0, 0, 0, 1, 0
    ]
  },
  BRIGHTNESS: {
    name: 'Bright',
    matrix: [
      1, 0, 0, 0, 50,
      0, 1, 0, 0, 50,
      0, 0, 1, 0, 50,
      0, 0, 0, 1, 0
    ]
  },
  COOL: {
    name: 'Cool',
    matrix: [
      1, 0, 0, 0, 0,
      0, 1, 0.1, 0, 0,
      0, 0, 1.2, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  WARM: {
    name: 'Warm',
    matrix: [
      1.2, 0, 0, 0, 0,
      0, 1, 0, 0, 0,
      0, 0, 0.8, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  SATURATE: {
    name: 'Saturate',
    matrix: [
      1.5, -0.3, -0.2, 0, 0,
      -0.2, 1.5, -0.3, 0, 0,
      -0.2, -0.3, 1.5, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  INVERT: {
    name: 'Invert',
    matrix: [
      -1, 0, 0, 0, 255,
      0, -1, 0, 0, 255,
      0, 0, -1, 0, 255,
      0, 0, 0, 1, 0
    ]
  },
  CONTRAST_STRETCH: {
    name: 'Contrast Stretch',
    matrix: [
      1.2, 0, 0, 0, -30,
      0, 1.2, 0, 0, -30,
      0, 0, 1.2, 0, -30,
      0, 0, 0, 1, 0
    ]
  },
  THRESHOLD_BW: {
    name: 'Threshold (B&W)',
    matrix: [
      0.299 * 4, 0.587 * 4, 0.114 * 4, 0, -300,
      0.299 * 4, 0.587 * 4, 0.114 * 4, 0, -300,
      0.299 * 4, 0.587 * 4, 0.114 * 4, 0, -300,
      0, 0, 0, 1, 0
    ]
  },
  GAMMA_ADJUST: {
    name: 'Gamma Adjust',
    matrix: [
      1.1, 0, 0, 0, 15,
      0, 1.1, 0, 0, 15,
      0, 0, 1.1, 0, 15,
      0, 0, 0, 1, 0
    ]
  },
  LOG_TRANSFORM: {
    name: 'Log Transform',
    matrix: [
      1.0, 0.1, 0.1, 0, 30,
      0.1, 1.0, 0.1, 0, 30,
      0.1, 0.1, 1.0, 0, 30,
      0, 0, 0, 1, 0
    ]
  },
  LAPLACIAN_SHARPEN: {
    name: 'Laplacian Sharpen',
    matrix: [
      0, -1.5, 0, 0, 0,
      -1.5, 7, -1.5, 0, 0,
      0, -1.5, 0, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  HIGH_BOOST_FILTER: {
    name: 'High-Boost Filter',
    matrix: [
      0, -2, 0, 0, 0,
      -2, 10, -2, 0, 0,
      0, -2, 0, 0, 0,
      0, 0, 0, 1, 0
    ]
  },
  BIT_PLANE_EFFECT: {
    name: 'Bit-Plane Effect (Approx)',
    matrix: [
      5, 5, 5, 0, -700,
      5, 5, 5, 0, -700,
      5, 5, 5, 0, -700,
      0, 0, 0, 1, 0
    ]
  }
};

export const FILTER_LIST = Object.values(FILTERS);

