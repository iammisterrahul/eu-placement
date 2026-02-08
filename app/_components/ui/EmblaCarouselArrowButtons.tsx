import React, {
    ComponentPropsWithRef,
    useCallback,
    useEffect,
    useState
} from 'react'
import { EmblaCarouselType } from 'embla-carousel'

type UsePrevNextButtonsType = {
    prevBtnDisabled: boolean
    nextBtnDisabled: boolean
    onPrevButtonClick: () => void
    onNextButtonClick: () => void
}

export const usePrevNextButtons = (
    emblaApi: EmblaCarouselType | undefined
): UsePrevNextButtonsType => {
    const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
    const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

    const onPrevButtonClick = useCallback(() => {
        if (!emblaApi) return
        emblaApi.goToPrev()
    }, [emblaApi])

    const onNextButtonClick = useCallback(() => {
        if (!emblaApi) return
        emblaApi.goToNext()
    }, [emblaApi])

    const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
        setPrevBtnDisabled(!emblaApi.canGoToPrev())
        setNextBtnDisabled(!emblaApi.canGoToNext())
    }, [])

    useEffect(() => {
        if (!emblaApi) return

        onSelect(emblaApi)
        emblaApi.on('reinit', onSelect).on('select', onSelect)
    }, [emblaApi, onSelect])

    return {
        prevBtnDisabled,
        nextBtnDisabled,
        onPrevButtonClick,
        onNextButtonClick
    }
}

type PropType = ComponentPropsWithRef<'button'>

export const PrevButton = (props: PropType) => {
    const { children, disabled, ...restProps } = props

    return (
        <button
            className={'embla__button embla__button--prev'.concat(
                disabled ? ' embla__button--disabled' : ''
            )}
            type="button"
            {...restProps}
        >
            <svg className="embla__button__svg" xmlns="http://www.w3.org/2000/svg" width="35" height="21" viewBox="0 0 35 21" fill="none">
                <path d="M11.9512 20.176C11.9512 20.176 8.19512 10.176 -8.34465e-07 10.176C8.19512 10.176 11.9512 0.176025 11.9512 0.176025M0.853658 10.176L35 10.176" stroke="#566BFC" />
            </svg>
            {children}
        </button>
    )
}

export const NextButton = (props: PropType) => {
    const { children, disabled, ...restProps } = props

    return (
        <button
            className={'embla__button embla__button--next'.concat(
                disabled ? ' embla__button--disabled' : ''
            )}
            type="button"
            {...restProps}
        >
            <svg className="embla__button__svg" xmlns="http://www.w3.org/2000/svg" width="35" height="21" viewBox="0 0 35 21" fill="none">
                <path d="M23.0488 20.176C23.0488 20.176 26.8049 10.176 35 10.176C26.8049 10.176 23.0488 0.176025 23.0488 0.176025M34.1463 10.176L0 10.176" stroke="#566BFC" />
            </svg>
            {children}
        </button>
    )
}
