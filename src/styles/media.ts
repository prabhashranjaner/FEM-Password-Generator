function customMedia(width: string) {
  return `@media (min-width:${width})`;
}

const media = {
  tablet: customMedia("678px"),
  desktop: customMedia("1024px"),
};

export default media;
