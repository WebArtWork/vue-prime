import type { DefaultPassThrough, PassThrough } from '@wawjs/vue-prime-core';
import type { PrimeVueCSPOptions, PrimeVueLocaleOptions, PrimeVueZIndexOptions } from '@wawjs/vue-prime-core/config';
import type { AccordionPassThroughOptions } from '@wawjs/vue-prime/accordion';
import type { AccordionContentPassThroughOptions } from '@wawjs/vue-prime/accordioncontent';
import type { AccordionHeaderPassThroughOptions } from '@wawjs/vue-prime/accordionheader';
import type { AccordionPanelPassThroughOptions } from '@wawjs/vue-prime/accordionpanel';
import type { AccordionTabPassThroughOptions } from '@wawjs/vue-prime/accordiontab';
import type { AnimateOnScrollDirectivePassThroughOptions } from '@wawjs/vue-prime/animateonscroll';
import type { AutoCompletePassThroughOptions } from '@wawjs/vue-prime/autocomplete';
import type { AvatarPassThroughOptions } from '@wawjs/vue-prime/avatar';
import type { AvatarGroupPassThroughOptions } from '@wawjs/vue-prime/avatargroup';
import type { BadgePassThroughOptions } from '@wawjs/vue-prime/badge';
import type { BadgeDirectivePassThroughOptions } from '@wawjs/vue-prime/badgedirective';
import type { BlockUIPassThroughOptions } from '@wawjs/vue-prime/blockui';
import type { BreadcrumbPassThroughOptions } from '@wawjs/vue-prime/breadcrumb';
import type { ButtonPassThroughOptions } from '@wawjs/vue-prime/button';
import type { ButtonGroupPassThroughOptions } from '@wawjs/vue-prime/buttongroup';
import type { CalendarPassThroughOptions } from '@wawjs/vue-prime/calendar';
import type { CardPassThroughOptions } from '@wawjs/vue-prime/card';
import type { CarouselPassThroughOptions } from '@wawjs/vue-prime/carousel';
import type { CascadeSelectPassThroughOptions } from '@wawjs/vue-prime/cascadeselect';
import type { ChartPassThroughOptions } from '@wawjs/vue-prime/chart';
import type { CheckboxPassThroughOptions } from '@wawjs/vue-prime/checkbox';
import type { CheckboxGroupPassThroughOptions } from '@wawjs/vue-prime/checkboxgroup';
import type { ChipPassThroughOptions } from '@wawjs/vue-prime/chip';
import type { ChipsPassThroughOptions } from '@wawjs/vue-prime/chips';
import type { ColorPickerPassThroughOptions } from '@wawjs/vue-prime/colorpicker';
import type { ColumnPassThroughOptions } from '@wawjs/vue-prime/column';
import type { ColumnGroupPassThroughOptions } from '@wawjs/vue-prime/columngroup';
import type { ConfirmDialogPassThroughOptions } from '@wawjs/vue-prime/confirmdialog';
import type { ConfirmPopupPassThroughOptions } from '@wawjs/vue-prime/confirmpopup';
import type { ContextMenuPassThroughOptions } from '@wawjs/vue-prime/contextmenu';
import type { DataTablePassThroughOptions } from '@wawjs/vue-prime/datatable';
import type { DataViewPassThroughOptions } from '@wawjs/vue-prime/dataview';
import type { DatePickerPassThroughOptions } from '@wawjs/vue-prime/datepicker';
import type { DeferredContentPassThroughOptions } from '@wawjs/vue-prime/deferredcontent';
import type { DialogPassThroughOptions } from '@wawjs/vue-prime/dialog';
import type { DividerPassThroughOptions } from '@wawjs/vue-prime/divider';
import type { DockPassThroughOptions } from '@wawjs/vue-prime/dock';
import type { DrawerPassThroughOptions } from '@wawjs/vue-prime/drawer';
import type { DropdownPassThroughOptions } from '@wawjs/vue-prime/dropdown';
import type { EditorPassThroughOptions } from '@wawjs/vue-prime/editor';
import type { FieldsetPassThroughOptions } from '@wawjs/vue-prime/fieldset';
import type { FileUploadPassThroughOptions } from '@wawjs/vue-prime/fileupload';
import type { FloatLabelPassThroughOptions } from '@wawjs/vue-prime/floatlabel';
import type { FluidPassThroughOptions } from '@wawjs/vue-prime/fluid';
import type { FocusTrapDirectivePassThroughOptions } from '@wawjs/vue-prime/focustrap';
import type { GalleriaPassThroughOptions } from '@wawjs/vue-prime/galleria';
import type { IconFieldPassThroughOptions } from '@wawjs/vue-prime/iconfield';
import type { IftaLabelPassThroughOptions } from '@wawjs/vue-prime/iftalabel';
import type { ImagePassThroughOptions } from '@wawjs/vue-prime/image';
import type { ImageComparePassThroughOptions } from '@wawjs/vue-prime/imagecompare';
import type { InlineMessagePassThroughOptions } from '@wawjs/vue-prime/inlinemessage';
import type { InplacePassThroughOptions } from '@wawjs/vue-prime/inplace';
import type { InputChipsPassThroughOptions } from '@wawjs/vue-prime/inputchips';
import type { InputGroupPassThroughOptions } from '@wawjs/vue-prime/inputgroup';
import type { InputGroupAddonPassThroughOptions } from '@wawjs/vue-prime/inputgroupaddon';
import type { InputIconPassThroughOptions } from '@wawjs/vue-prime/inputicon';
import type { InputMaskPassThroughOptions } from '@wawjs/vue-prime/inputmask';
import type { InputNumberPassThroughOptions } from '@wawjs/vue-prime/inputnumber';
import type { InputOtpPassThroughOptions } from '@wawjs/vue-prime/inputotp';
import type { InputSwitchPassThroughOptions } from '@wawjs/vue-prime/inputswitch';
import type { InputTextPassThroughOptions } from '@wawjs/vue-prime/inputtext';
import type { KeyFilterDirectivePassThroughOptions } from '@wawjs/vue-prime/keyfilter';
import type { KnobPassThroughOptions } from '@wawjs/vue-prime/knob';
import type { ListboxPassThroughOptions } from '@wawjs/vue-prime/listbox';
import type { MegaMenuPassThroughOptions } from '@wawjs/vue-prime/megamenu';
import type { MenuPassThroughOptions } from '@wawjs/vue-prime/menu';
import type { MenubarPassThroughOptions } from '@wawjs/vue-prime/menubar';
import type { MessagePassThroughOptions } from '@wawjs/vue-prime/message';
import type { MeterGroupPassThroughOptions } from '@wawjs/vue-prime/metergroup';
import type { MultiSelectPassThroughOptions } from '@wawjs/vue-prime/multiselect';
import type { OrderListPassThroughOptions } from '@wawjs/vue-prime/orderlist';
import type { OrganizationChartPassThroughOptions } from '@wawjs/vue-prime/organizationchart';
import type { OverlayBadgePassThroughOptions } from '@wawjs/vue-prime/overlaybadge';
import type { OverlayPanelPassThroughOptions } from '@wawjs/vue-prime/overlaypanel';
import type { PaginatorPassThroughOptions } from '@wawjs/vue-prime/paginator';
import type { PanelPassThroughOptions } from '@wawjs/vue-prime/panel';
import type { PanelMenuPassThroughOptions } from '@wawjs/vue-prime/panelmenu';
import type { PassThroughOptions } from '@wawjs/vue-prime/passthrough';
import type { PasswordPassThroughOptions } from '@wawjs/vue-prime/password';
import type { PickListPassThroughOptions } from '@wawjs/vue-prime/picklist';
import type { PopoverPassThroughOptions } from '@wawjs/vue-prime/popover';
import type { ProgressBarPassThroughOptions } from '@wawjs/vue-prime/progressbar';
import type { ProgressSpinnerPassThroughOptions } from '@wawjs/vue-prime/progressspinner';
import type { RadioButtonPassThroughOptions } from '@wawjs/vue-prime/radiobutton';
import type { RadioButtonGroupPassThroughOptions } from '@wawjs/vue-prime/radiobuttongroup';
import type { RatingPassThroughOptions } from '@wawjs/vue-prime/rating';
import type { RippleDirectivePassThroughOptions } from '@wawjs/vue-prime/ripple';
import type { RowPassThroughOptions } from '@wawjs/vue-prime/row';
import type { ScrollPanelPassThroughOptions } from '@wawjs/vue-prime/scrollpanel';
import type { ScrollTopPassThroughOptions } from '@wawjs/vue-prime/scrolltop';
import type { SelectPassThroughOptions } from '@wawjs/vue-prime/select';
import type { SelectButtonPassThroughOptions } from '@wawjs/vue-prime/selectbutton';
import type { SidebarPassThroughOptions } from '@wawjs/vue-prime/sidebar';
import type { SkeletonPassThroughOptions } from '@wawjs/vue-prime/skeleton';
import type { SliderPassThroughOptions } from '@wawjs/vue-prime/slider';
import type { SpeedDialPassThroughOptions } from '@wawjs/vue-prime/speeddial';
import type { SplitButtonPassThroughOptions } from '@wawjs/vue-prime/splitbutton';
import type { SplitterPassThroughOptions } from '@wawjs/vue-prime/splitter';
import type { SplitterPanelPassThroughOptions } from '@wawjs/vue-prime/splitterpanel';
import type { StepPassThroughOptions } from '@wawjs/vue-prime/step';
import type { StepItemPassThroughOptions } from '@wawjs/vue-prime/stepitem';
import type { StepListPassThroughOptions } from '@wawjs/vue-prime/steplist';
import type { StepPanelPassThroughOptions } from '@wawjs/vue-prime/steppanel';
import type { StepPanelsPassThroughOptions } from '@wawjs/vue-prime/steppanels';
import type { StepperPassThroughOptions } from '@wawjs/vue-prime/stepper';
import type { StepsPassThroughOptions } from '@wawjs/vue-prime/steps';
import type { StyleClassDirectivePassThroughOptions } from '@wawjs/vue-prime/styleclass';
import type { TabPassThroughOptions } from '@wawjs/vue-prime/tab';
import type { TabListPassThroughOptions } from '@wawjs/vue-prime/tablist';
import type { TabMenuPassThroughOptions } from '@wawjs/vue-prime/tabmenu';
import type { TabPanelPassThroughOptions } from '@wawjs/vue-prime/tabpanel';
import type { TabPanelsPassThroughOptions } from '@wawjs/vue-prime/tabpanels';
import type { TabsPassThroughOptions } from '@wawjs/vue-prime/tabs';
import type { TabViewPassThroughOptions } from '@wawjs/vue-prime/tabview';
import type { TagPassThroughOptions } from '@wawjs/vue-prime/tag';
import type { TerminalPassThroughOptions } from '@wawjs/vue-prime/terminal';
import type { TextareaPassThroughOptions } from '@wawjs/vue-prime/textarea';
import type { TieredMenuPassThroughOptions } from '@wawjs/vue-prime/tieredmenu';
import type { TimelinePassThroughOptions } from '@wawjs/vue-prime/timeline';
import type { ToastPassThroughOptions } from '@wawjs/vue-prime/toast';
import type { ToggleButtonPassThroughOptions } from '@wawjs/vue-prime/togglebutton';
import type { ToggleSwitchPassThroughOptions } from '@wawjs/vue-prime/toggleswitch';
import type { ToolbarPassThroughOptions } from '@wawjs/vue-prime/toolbar';
import type { TooltipDirectivePassThroughOptions } from '@wawjs/vue-prime/tooltip';
import type { TreePassThroughOptions } from '@wawjs/vue-prime/tree';
import type { TreeSelectPassThroughOptions } from '@wawjs/vue-prime/treeselect';
import type { TreeTablePassThroughOptions } from '@wawjs/vue-prime/treetable';
import type { VirtualScrollerPassThroughOptions } from '@wawjs/vue-prime/virtualscroller';

export * from '@wawjs/vue-prime-core/config';
export { default } from '@wawjs/vue-prime-core/config';

export interface PrimeVueConfiguration {
    ripple?: boolean;
    /**
     * @deprecated since v4.0. Use 'inputVariant' instead.
     */
    inputStyle?: 'filled' | 'outlined' | undefined;
    inputVariant?: 'filled' | 'outlined' | undefined;
    locale?: PrimeVueLocaleOptions;
    filterMatchModeOptions?: any;
    zIndex?: PrimeVueZIndexOptions;
    theme?: any;
    unstyled?: boolean;
    pt?: PassThrough<PrimeVuePTOptions>;
    ptOptions?: PassThroughOptions;
    csp?: PrimeVueCSPOptions;
}

export interface PrimeVuePTOptions {
    accordion?: DefaultPassThrough<AccordionPassThroughOptions>;
    accordionpanel?: DefaultPassThrough<AccordionPanelPassThroughOptions>;
    accordionheader?: DefaultPassThrough<AccordionHeaderPassThroughOptions>;
    accordioncontent?: DefaultPassThrough<AccordionContentPassThroughOptions>;
    /**
     * @deprecated since v4. Use the new structure of Accordion instead.
     */
    accordiontab?: DefaultPassThrough<AccordionTabPassThroughOptions>;
    autocomplete?: DefaultPassThrough<AutoCompletePassThroughOptions>;
    avatar?: DefaultPassThrough<AvatarPassThroughOptions>;
    avatargroup?: DefaultPassThrough<AvatarGroupPassThroughOptions>;
    badge?: DefaultPassThrough<BadgePassThroughOptions>;
    blockui?: DefaultPassThrough<BlockUIPassThroughOptions>;
    breadcrumb?: DefaultPassThrough<BreadcrumbPassThroughOptions>;
    button?: DefaultPassThrough<ButtonPassThroughOptions>;
    buttongroup?: DefaultPassThrough<ButtonGroupPassThroughOptions>;
    /**
     * @deprecated since v4. Use the new structure of DatePicker instead.
     */
    calendar?: DefaultPassThrough<CalendarPassThroughOptions>;
    card?: DefaultPassThrough<CardPassThroughOptions>;
    carousel?: DefaultPassThrough<CarouselPassThroughOptions>;
    cascadeselect?: DefaultPassThrough<CascadeSelectPassThroughOptions>;
    chart?: DefaultPassThrough<ChartPassThroughOptions>;
    checkbox?: DefaultPassThrough<CheckboxPassThroughOptions>;
    checkboxgroup?: DefaultPassThrough<CheckboxGroupPassThroughOptions>;
    chip?: DefaultPassThrough<ChipPassThroughOptions>;
    /**
     * @deprecated since v4. Use the new structure of InputChips instead.
     */
    chips?: DefaultPassThrough<ChipsPassThroughOptions>;
    colorpicker?: DefaultPassThrough<ColorPickerPassThroughOptions>;
    column?: DefaultPassThrough<ColumnPassThroughOptions>;
    columngroup?: DefaultPassThrough<ColumnGroupPassThroughOptions>;
    confirmdialog?: DefaultPassThrough<ConfirmDialogPassThroughOptions>;
    confirmpopup?: DefaultPassThrough<ConfirmPopupPassThroughOptions>;
    contextmenu?: DefaultPassThrough<ContextMenuPassThroughOptions>;
    datatable?: DefaultPassThrough<DataTablePassThroughOptions>;
    dataview?: DefaultPassThrough<DataViewPassThroughOptions>;
    datepicker?: DefaultPassThrough<DatePickerPassThroughOptions>;
    deferredcontent?: DefaultPassThrough<DeferredContentPassThroughOptions>;
    divider?: DefaultPassThrough<DividerPassThroughOptions>;
    dialog?: DefaultPassThrough<DialogPassThroughOptions>;
    dock?: DefaultPassThrough<DockPassThroughOptions>;
    drawer?: DefaultPassThrough<DrawerPassThroughOptions>;
    /**
     * @deprecated since v4. Use the new structure of Select instead.
     */
    dropdown?: DefaultPassThrough<DropdownPassThroughOptions>;
    dynamicdialog?: DefaultPassThrough<DialogPassThroughOptions>;
    editor?: DefaultPassThrough<EditorPassThroughOptions>;
    fieldset?: DefaultPassThrough<FieldsetPassThroughOptions>;
    fileupload?: DefaultPassThrough<FileUploadPassThroughOptions>;
    floatlabel?: DefaultPassThrough<FloatLabelPassThroughOptions>;
    fluid?: DefaultPassThrough<FluidPassThroughOptions>;
    galleria?: DefaultPassThrough<GalleriaPassThroughOptions>;
    iconfield?: DefaultPassThrough<IconFieldPassThroughOptions>;
    iftalabel?: DefaultPassThrough<IftaLabelPassThroughOptions>;
    image?: DefaultPassThrough<ImagePassThroughOptions>;
    imagecompare?: DefaultPassThrough<ImageComparePassThroughOptions>;
    inlinemessage?: DefaultPassThrough<InlineMessagePassThroughOptions>;
    inplace?: DefaultPassThrough<InplacePassThroughOptions>;
    inputchips?: DefaultPassThrough<InputChipsPassThroughOptions>;
    inputgroup?: DefaultPassThrough<InputGroupPassThroughOptions>;
    inputgroupaddon?: DefaultPassThrough<InputGroupAddonPassThroughOptions>;
    inputicon?: DefaultPassThrough<InputIconPassThroughOptions>;
    inputmask?: DefaultPassThrough<InputMaskPassThroughOptions>;
    inputnumber?: DefaultPassThrough<InputNumberPassThroughOptions>;
    /**
     * @deprecated since v4. Use the new structure of ToggleSwitch instead.
     */
    inputotp?: DefaultPassThrough<InputOtpPassThroughOptions>;
    inputswitch?: DefaultPassThrough<InputSwitchPassThroughOptions>;
    inputtext?: DefaultPassThrough<InputTextPassThroughOptions>;
    knob?: DefaultPassThrough<KnobPassThroughOptions>;
    listbox?: DefaultPassThrough<ListboxPassThroughOptions>;
    megamenu?: DefaultPassThrough<MegaMenuPassThroughOptions>;
    menu?: DefaultPassThrough<MenuPassThroughOptions>;
    menubar?: DefaultPassThrough<MenubarPassThroughOptions>;
    message?: DefaultPassThrough<MessagePassThroughOptions>;
    metergroup?: DefaultPassThrough<MeterGroupPassThroughOptions>;
    multiselect?: DefaultPassThrough<MultiSelectPassThroughOptions>;
    orderlist?: DefaultPassThrough<OrderListPassThroughOptions>;
    organizationchart?: DefaultPassThrough<OrganizationChartPassThroughOptions>;
    overlaybadge?: DefaultPassThrough<OverlayBadgePassThroughOptions>;
    /**
     * @deprecated since v4. Use the new structure of Popover instead.
     */
    overlaypanel?: DefaultPassThrough<OverlayPanelPassThroughOptions>;
    paginator?: DefaultPassThrough<PaginatorPassThroughOptions>;
    panel?: DefaultPassThrough<PanelPassThroughOptions>;
    panelmenu?: DefaultPassThrough<PanelMenuPassThroughOptions>;
    password?: DefaultPassThrough<PasswordPassThroughOptions>;
    picklist?: DefaultPassThrough<PickListPassThroughOptions>;
    popover?: DefaultPassThrough<PopoverPassThroughOptions>;
    progressbar?: DefaultPassThrough<ProgressBarPassThroughOptions>;
    progressspinner?: DefaultPassThrough<ProgressSpinnerPassThroughOptions>;
    radiobutton?: DefaultPassThrough<RadioButtonPassThroughOptions>;
    radiobuttongroup?: DefaultPassThrough<RadioButtonGroupPassThroughOptions>;
    rating?: DefaultPassThrough<RatingPassThroughOptions>;
    row?: DefaultPassThrough<RowPassThroughOptions>;
    scrollpanel?: DefaultPassThrough<ScrollPanelPassThroughOptions>;
    scrolltop?: DefaultPassThrough<ScrollTopPassThroughOptions>;
    /**
     * @deprecated since v4. Use the new structure of Drawer instead.
     */
    sidebar?: DefaultPassThrough<SidebarPassThroughOptions>;
    skeleton?: DefaultPassThrough<SkeletonPassThroughOptions>;
    slider?: DefaultPassThrough<SliderPassThroughOptions>;
    speeddial?: DefaultPassThrough<SpeedDialPassThroughOptions>;
    selectbutton?: DefaultPassThrough<SelectButtonPassThroughOptions>;
    select?: DefaultPassThrough<SelectPassThroughOptions>;
    splitbutton?: DefaultPassThrough<SplitButtonPassThroughOptions>;
    splitter?: DefaultPassThrough<SplitterPassThroughOptions>;
    splitterpanel?: DefaultPassThrough<SplitterPanelPassThroughOptions>;
    step?: DefaultPassThrough<StepPassThroughOptions>;
    stepitem?: DefaultPassThrough<StepItemPassThroughOptions>;
    steplist?: DefaultPassThrough<StepListPassThroughOptions>;
    steppanel?: DefaultPassThrough<StepPanelPassThroughOptions>;
    steppanels?: DefaultPassThrough<StepPanelsPassThroughOptions>;
    stepper?: DefaultPassThrough<StepperPassThroughOptions>;
    steps?: DefaultPassThrough<StepsPassThroughOptions>;
    tabmenu?: DefaultPassThrough<TabMenuPassThroughOptions>;
    tabs?: DefaultPassThrough<TabsPassThroughOptions>;
    tablist?: DefaultPassThrough<TabListPassThroughOptions>;
    tab?: DefaultPassThrough<TabPassThroughOptions>;
    tabpanels?: DefaultPassThrough<TabPanelsPassThroughOptions>;
    tabpanel?: DefaultPassThrough<TabPanelPassThroughOptions>;
    /**
     * @deprecated since v4. Use tabs instead.
     */
    tabview?: DefaultPassThrough<TabViewPassThroughOptions>;
    tag?: DefaultPassThrough<TagPassThroughOptions>;
    terminal?: DefaultPassThrough<TerminalPassThroughOptions>;
    textarea?: DefaultPassThrough<TextareaPassThroughOptions>;
    tieredmenu?: DefaultPassThrough<TieredMenuPassThroughOptions>;
    timeline?: DefaultPassThrough<TimelinePassThroughOptions>;
    toast?: DefaultPassThrough<ToastPassThroughOptions>;
    togglebutton?: DefaultPassThrough<ToggleButtonPassThroughOptions>;
    toggleswitch?: DefaultPassThrough<ToggleSwitchPassThroughOptions>;
    toolbar?: DefaultPassThrough<ToolbarPassThroughOptions>;
    tree?: DefaultPassThrough<TreePassThroughOptions>;
    treeselect?: DefaultPassThrough<TreeSelectPassThroughOptions>;
    treetable?: DefaultPassThrough<TreeTablePassThroughOptions>;
    virtualscroller?: DefaultPassThrough<VirtualScrollerPassThroughOptions>;
    directives?: {
        animate?: AnimateOnScrollDirectivePassThroughOptions;
        badge?: BadgeDirectivePassThroughOptions;
        focustrap?: FocusTrapDirectivePassThroughOptions;
        keyfilter?: KeyFilterDirectivePassThroughOptions;
        ripple?: RippleDirectivePassThroughOptions;
        styleclass?: StyleClassDirectivePassThroughOptions;
        tooltip?: TooltipDirectivePassThroughOptions;
    };
    global?: {
        css?: ((options: any) => string | undefined) | string | undefined;
    };
}
