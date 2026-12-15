import logger from '../utils/Logger.js';

class orderFood {
    constructor(page) {
        this.page = page;
    }

    async clickOrderFood() {
        logger.info('Clicking Order Food Button');

        const buttonCount = await this.orderFoodButton.count();
        if (buttonCount > 0) {
            await this.orderFoodButton.click();
            return;
        }

        await this.orderFoodLink.click();
    }

    async clickBuyNow() {
        logger.info('Clicking Buy Now Button');
        await this.buyNowButton.click();
    }


}

export default orderFood;