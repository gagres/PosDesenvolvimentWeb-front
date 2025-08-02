export default class Product {
    constructor(
        public id: number,
        public name: string,
        public category: string,
        public description: string,
        public price: number,
        public pictureUrl: string,
    ) { }

    public static fromObject(obj: any): Product {
        return new Product(
            obj.id,
            obj.name,
            obj.category,
            obj.description,
            Number(obj.price),
            obj.pictureUrl
        );
    }
}