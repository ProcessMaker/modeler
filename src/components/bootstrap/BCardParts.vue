<script>
function makePart(name, defaultClass, defaultTag = "div") {
  return {
    name,
    props: {
      tag: { type: String, default: defaultTag }
    },
    render() {
      const Tag = this.tag;
      return (
        <Tag class={defaultClass} {...this.$attrs}>
          {this.$slots.default?.()}
        </Tag>
      );
    }
  };
}

export const BCardBody = makePart("BCardBody", "card-body");
export const BCardHeader = makePart("BCardHeader", "card-header");
export const BCardFooter = makePart("BCardFooter", "card-footer");
export const BCardText = makePart("BCardText", "card-text", "p");
export const BCardGroup = makePart("BCardGroup", "card-group");
</script>
