<template>
    <div>
        <form class="form">
            <div class="sf-property--full-width">
                <SfInput
                    value=""
                    label="Name on Card *"
                    name="name"
                    type="text"
                    valid
                    errorMessage="Error message here."
                    :required="false"
                    :disabled="false"
                    :hasShowPassword="false"
                    placeholder=""
                />
            </div>
            <div class="sf-property--full-width">
                <SfInput
                    value=""
                    label="Card Number *"
                    name="name"
                    type="text"
                    valid
                    errorMessage="Error message here."
                    :required="false"
                    :disabled="false"
                    :hasShowPassword="false"
                    placeholder=""
                />
            </div>
            <div class="sf-property--full-width sf-d-flex">
                <div class="sf-property--half-width">
                    <SfInput
                        value=""
                        label="Expiration Date *"
                        name="name"
                        type="text"
                        valid
                        errorMessage="Error message here."
                        :required="false"
                        :disabled="false"
                        :hasShowPassword="false"
                        placeholder=""
                    />
                </div>
                <div class="sf-property--half-width">
                    <SfInput
                        value=""
                        label="CVV *"
                        name="name"
                        type="text"
                        valid
                        errorMessage="Error message here."
                        :required="false"
                        :disabled="false"
                        :hasShowPassword="false"
                        placeholder=""
                    />
                </div>
            </div>
            <div class="sf-property--full-width">
                <SfInput
                    value=""
                    label="Coupon Code"
                    name="name"
                    type="text"
                    valid
                    errorMessage="Error message here."
                    :required="false"
                    :disabled="false"
                    :hasShowPassword="false"
                    placeholder=""
                />
            </div>
            <div class="form__action">
                <SfButton type="submit">Save and Continue</SfButton>
            </div>
        </form>
    </div>
</template>

<script>
import { SfInput, SfButton } from '@storefront-ui/vue';
export default {
    name:'Eway',
    components: {
        SfButton,
        SfInput
    }
}
</script>
<style lang="scss" scoped>
.form {
    padding: var(--spacer-sm) 0;
    .sf-d-flex{
        display: flex;
        .sf-property--half-width {
            width: 48%;
            padding: var(--spacer-sm) 0 var(--spacer-xs) 0;
        }
    }
}
@media (max-width: 767px) {
    .form {
        .sf-d-flex{
            flex-direction: column;
            .sf-property--half-width {
                width: 100%;
                padding: 0;
            }
        }
    }
}
</style>