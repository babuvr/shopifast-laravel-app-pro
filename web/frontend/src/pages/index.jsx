import { Frame } from '@shopify/polaris';
import { ShopiFast, Shopify } from '../assets';
import './index.css';

export default function HomePage() {
  return (
    <Frame>
      <div class="sh-app__body">
        <div class="sh-app__logos">
          <div class="sh-app__logo-container">
            <div class="sh-app__logo-background sh-app__logo-background--green"></div>
            <img src={Shopify} alt="Shopify" class="sh-app__logo" />
          </div>
          <div class="sh-app__logo-container">
            <div class="sh-app__logo-background sh-app__logo-background--purple"></div>
            <img src={ShopiFast} alt="ShopiFast" class="sh-app__logo" />
          </div>
        </div>
        <div class="sh-app__text">
          <h2 class="sh-app__heading">Start Your Project</h2>
          <p class="sh-app__subtext">
            Create something extraordinary with our powerful tools
          </p>
          <p className="sh-app__sub_subtext">
            Edit <i>pages/index.jsx</i>
          </p>
          <a href="https://www.shopifast.dev/docs" target="_blank">
            Docs
          </a>
        </div>
      </div>
    </Frame>
  );
}
